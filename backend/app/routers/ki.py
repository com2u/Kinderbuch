"""KI-Status, KI-Protokoll und Verbindungstest (nur Admin; specs/07 §3 „KI-Protokoll“, WP-09)."""

import json
from datetime import datetime
from typing import Annotated, Any, Literal

from fastapi import APIRouter, Depends, File, Form, Query, Request, UploadFile
from fastapi.concurrency import run_in_threadpool
from pydantic import BaseModel, ConfigDict, StringConstraints
from sqlalchemy import select
from sqlalchemy.orm import Session

from ..ai import anbieter, foto_figur, foto_merkmale, story_aus_text, svg_erzeugung
from ..ai import operationen as ops
from ..ai.anbieter import KiFehler
from ..ai.gateway import aufrufen, heutige_kosten
from ..ai.schutz import namen_aus_personalisierung
from ..config import get_settings
from ..db import get_session
from ..models import Asset, GalerieBild, KiAufruf, Story
from ..models.nutzer import BuchungsArt
from ..models.typen import AssetTyp, Kategorie, KiArt, jetzt
from ..problems import problem
from ..rollen import Admin, Anfrager, Rolle, aktuelle_rolle
from ..services import besitz, konten
from ..services import foto as foto_dienst

router = APIRouter(prefix="/ki", tags=["ki"])
DB = Annotated[Session, Depends(get_session)]

TEST_PROMPT = "Antworte nur mit dem Wort OK."


class AufgabeStatus(BaseModel):
    aufgabe: str
    anbieter: str
    modell: str


class KiStatus(BaseModel):
    cloud_eingerichtet: bool
    cloud_adresse: str
    lokal_an: bool
    lokal_adresse: str
    aufgaben: list[AufgabeStatus]
    tageslimit: float
    heute_kosten: float


class AufrufAus(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    erstellt_am: datetime
    rolle: str
    art: KiArt
    modell: str
    status: str
    kosten: float | None
    dauer: float | None
    prompt: str
    antwort: Any
    moderation: dict[str, Any]


class TestEingabe(BaseModel):
    aufgabe: KiArt = KiArt.operationen


class TestAus(BaseModel):
    antwort: str
    modell: str
    dauer: float
    kosten: float | None
    aufruf_id: int


def ki_status(db: Session) -> KiStatus:
    s = get_settings()
    aufgaben = []
    for art in anbieter.AUFGABE_EINSTELLUNG:
        try:
            z = anbieter.ziel_fuer(art)
            aufgaben.append(AufgabeStatus(aufgabe=art.value, anbieter=z.anbieter, modell=z.modell))
        except KiFehler as exc:
            aufgaben.append(AufgabeStatus(aufgabe=art.value, anbieter="?", modell=exc.technisch))
    return KiStatus(
        cloud_eingerichtet=bool(s.ai_cloud_api_key and s.ai_cloud_api_key.get_secret_value()),
        cloud_adresse=s.ai_cloud_base_url,
        lokal_an=s.ai_local_enabled,
        lokal_adresse=s.ai_local_base_url,
        aufgaben=aufgaben,
        tageslimit=s.ai_tageslimit,
        heute_kosten=heutige_kosten(db),
    )


@router.get("/status", response_model=KiStatus)
def status(db: DB, _: Admin):
    return ki_status(db)


@router.get("/protokoll", response_model=list[AufrufAus])
def protokoll(db: DB, _: Admin, anzahl: Annotated[int, Query(ge=1, le=500)] = 50):
    return list(db.scalars(select(KiAufruf).order_by(KiAufruf.id.desc()).limit(anzahl)))


@router.post("/test", response_model=TestAus)
def test(eingabe: TestEingabe, db: DB, rolle: Admin, request: Request):
    """Kleiner Verbindungstest mit dem Modell der gewählten Aufgabe (kostet nur Bruchteile eines Cents)."""
    try:
        e = aufrufen(db, eingabe.aufgabe, [{"role": "user", "content": TEST_PROMPT}], rolle=rolle, max_tokens=10)
    except KiFehler as exc:
        return problem(exc.status, exc.meldung, request.url.path)
    return TestAus(antwort=e.text, modell=e.modell, dauer=e.dauer, kosten=e.kosten, aufruf_id=e.aufruf_id)


# ------------------------------------------------------------------ Prompt → Operationen (WP-10)


class OperationenEingabe(BaseModel):
    model_config = ConfigDict(extra="forbid")

    story_id: str | None = None
    seite_nr: int = 1
    seiten_name: str = ""
    daten: dict[str, Any]
    auswahl: list[str] = []
    bild: Literal["start", "ende"] = "start"
    stufe: Literal["2-3", "4-5", "6-8"] = "4-5"
    prompt: Annotated[str, StringConstraints(strip_whitespace=True, min_length=1, max_length=1000)]
    personalisierung: dict[str, Any] = {}


OPERATIONEN_KOSTEN = 1  # Credits je Wunsch


class OperationenAus(BaseModel):
    erklaerung: str
    operationen: list[dict[str, Any]]
    abgelehnt: list[dict[str, Any]]
    aufruf_id: int
    kontext: dict[str, Any]


@router.post("/operationen", response_model=OperationenAus)
def operationen(eingabe: OperationenEingabe, db: DB, ctx: Anfrager, request: Request):
    """Wunsch im Editor → geprüfte Operationen zur Vorschau (specs/06 §6). Ausgeführt wird erst nach „Annehmen“.

    Eltern und Benutzer bezahlen jeden Wunsch mit 1 Credit (docs/03 Nr. 146); der Admin nicht.
    """
    rolle = ctx.rolle
    zahlt = rolle in (Rolle.eltern, Rolle.benutzer)
    if zahlt and (ctx.nutzer.konto is None or ctx.nutzer.konto.saldo < OPERATIONEN_KOSTEN):
        return problem(402, "Dein Guthaben ist aufgebraucht. Du kannst neue Credits bekommen.", request.url.path)
    story = db.get(Story, eingabe.story_id) if eingabe.story_id else None
    kat = ops.katalog(db)
    kontext = ops.kontext_paket(
        rolle=rolle,
        story={"id": story.id, "titel": story.titel, **(story.steckbrief or {})} if story else None,
        seite=eingabe.daten,
        seiten_nr=eingabe.seite_nr,
        seiten_name=eingabe.seiten_name,
        auswahl=eingabe.auswahl,
        bild=eingabe.bild,
        stufe=eingabe.stufe,
        personalisierung=eingabe.personalisierung,
        kat=kat,
    )
    try:
        e = aufrufen(
            db,
            KiArt.operationen,
            ops.nachrichten(kontext, eingabe.prompt, kat),
            rolle=rolle,
            namen=namen_aus_personalisierung(eingabe.personalisierung),
            wunsch=eingabe.prompt,
            kontext=kontext,
            json_antwort=True,
            temperatur=0.2,
        )
    except KiFehler as exc:
        return problem(exc.status, exc.meldung, request.url.path)
    erklaerung, gueltig, abgelehnt = ops.pruefen(e.json, eingabe.daten, rolle, kat)
    if zahlt:
        konten.buchen(
            db, ctx.nutzer, -OPERATIONEN_KOSTEN, BuchungsArt.verbrauch, "KI-Wunsch im Editor", bezug=f"ki:{e.aufruf_id}"
        )
        db.commit()
    return OperationenAus(
        erklaerung=erklaerung, operationen=gueltig, abgelehnt=abgelehnt, aufruf_id=e.aufruf_id, kontext=kontext
    )


# ------------------------------------------------------------------ KI im Katalog (WP-11)


class KatalogAuftrag(BaseModel):
    model_config = ConfigDict(extra="forbid")

    art: Literal["neu", "version", "variante", "kopie"]
    beschreibung: Annotated[str, StringConstraints(strip_whitespace=True, min_length=3, max_length=1000)]
    objekt_id: str | None = None
    name: Annotated[str, StringConstraints(strip_whitespace=True, min_length=1, max_length=120)] | None = None
    kategorie: Kategorie | None = None
    referenz_svg: Annotated[str, StringConstraints(max_length=200_000)] | None = None
    achse: Annotated[str, StringConstraints(pattern=r"^[a-z][a-z0-9_]*$", max_length=40)] | None = None
    wert: Annotated[str, StringConstraints(strip_whitespace=True, min_length=1, max_length=40)] | None = None
    geschichte_id: Annotated[str, StringConstraints(max_length=120)] | None = None


class KatalogErgebnis(BaseModel):
    ok: bool
    objekt_id: str
    version_id: int
    variante_url: str | None
    bericht: dict[str, Any]
    versuche: int


@router.post("/katalog", response_model=KatalogErgebnis)
def katalog_erzeugen(
    eingabe: KatalogAuftrag, db: DB, rolle: Annotated[Rolle, Depends(aktuelle_rolle)], request: Request
):
    """Neues Objekt, Version, Variante oder Kopie per KI (docs/03 Nr. 111); Ergebnis: Entwurf oder abgelehnt."""
    try:
        e = svg_erzeugung.erzeugen(db, svg_erzeugung.Auftrag(**eingabe.model_dump()), rolle)
    except KiFehler as exc:
        db.rollback()
        return problem(exc.status, exc.meldung, request.url.path)
    return KatalogErgebnis(
        ok=e.ok,
        objekt_id=e.objekt_id,
        version_id=e.version_id,
        variante_url=e.variante_url,
        bericht=e.bericht,
        versuche=e.versuche,
    )


# ------------------------------------------------------------------ Foto → Avatar (WP-15, docs/03 Nr. 148)

FOTO_KOSTEN = 1  # Credits je Foto für Eltern und Benutzer
EINWILLIGUNG_TEXT_VERSION = "2026-12-28"


class AvatarMerkmale(BaseModel):
    merkmale: dict[str, Any]
    hinweise: list[str]
    aufruf_id: int


@router.post("/avatar-aus-foto", response_model=AvatarMerkmale)
async def avatar_aus_foto(
    ctx: Anfrager,
    db: DB,
    request: Request,
    foto: Annotated[UploadFile, File()],
    figur: Annotated[str, Form(pattern=r"^(kind|mama|papa|geschwister|freund1|freund2|oma|opa|haustier)$")],
    paletten: Annotated[str, Form(max_length=6000)],
    einwilligung: Annotated[bool, Form()] = False,
):
    """Foto → Merkmale für den Avatar. Das Foto wird nur im Arbeitsspeicher verarbeitet und nie gespeichert."""
    if ctx.rolle == Rolle.kind:
        return problem(403, "Das geht nur für Erwachsene.", request.url.path)
    if not einwilligung:
        return problem(422, "Bitte bestätige zuerst, dass du das Foto verwenden darfst.", request.url.path)
    zahlt = ctx.rolle in (Rolle.eltern, Rolle.benutzer)
    if zahlt and (ctx.nutzer.konto is None or ctx.nutzer.konto.saldo < FOTO_KOSTEN):
        return problem(402, "Dein Guthaben ist aufgebraucht. Du kannst neue Credits bekommen.", request.url.path)
    try:
        roh = await foto.read(foto_dienst.MAX_BYTES + 1)
        bild, mime = foto_dienst.pruefen_und_bereinigen(roh)
        del roh
        try:
            roh_paletten = json.loads(paletten)
        except json.JSONDecodeError:
            raise KiFehler(422, "Die Farbauswahl ist ungültig.") from None
        if figur == "haustier":
            fell = foto_merkmale.fell_paletten_pruefen(roh_paletten)
            merkmale, aufruf_id = await run_in_threadpool(
                foto_merkmale.tier_aus_foto, db, bild, mime, fell, rolle=ctx.rolle, nutzer=ctx.nutzer.kennung
            )
        else:
            farben = foto_merkmale.paletten_pruefen(roh_paletten)
            merkmale, aufruf_id = await run_in_threadpool(
                foto_merkmale.merkmale_aus_foto, db, bild, mime, farben, rolle=ctx.rolle, nutzer=ctx.nutzer.kennung
            )
    except foto_dienst.FotoFehler as exc:
        return problem(422, exc.meldung, request.url.path)
    except KiFehler as exc:
        return problem(exc.status, exc.meldung, request.url.path)
    finally:
        bild = b""
    # Nachweis der Einwilligung; die Datei selbst gibt es nicht (datei bleibt leer)
    db.add(
        Asset(
            typ=AssetTyp.foto,
            datei=None,
            besitzer=ctx.nutzer.kennung,
            zweck=f"avatar:{figur}",
            einwilligung={
                "zweck": "avatar_aus_foto",
                "cloud_verarbeitung": get_settings().ai_aufgabe_vision.startswith("cloud:"),
                "text_version": EINWILLIGUNG_TEXT_VERSION,
                "zeit": jetzt().isoformat(),
                "foto_geloescht": True,
            },
        )
    )
    if zahlt:
        konten.buchen(db, ctx.nutzer, -FOTO_KOSTEN, BuchungsArt.verbrauch, "Avatar aus Foto", bezug=f"ki:{aufruf_id}")
    db.commit()
    return AvatarMerkmale(merkmale=merkmale.werte, hinweise=merkmale.hinweise, aufruf_id=aufruf_id)


FIGUR_KOSTEN = 3  # eine neue Zeichnung (docs/03 Nr. 150)
POSE_KOSTEN = 1  # eine weitere Haltung aus der fertigen Zeichnung
FIGUR_MUSTER = r"^(kind|mama|papa|geschwister|freund1|freund2|oma|opa|haustier)$"


class FigurBeschreibung(BaseModel):
    beschreibung: str
    aufruf_id: int


class FigurZeichnung(BaseModel):
    svg: str
    pose: str
    aufruf_id: int


def _einwilligung_merken(db: Session, ctx: Any, figur: str) -> None:
    db.add(
        Asset(
            typ=AssetTyp.foto,
            datei=None,
            besitzer=ctx.nutzer.kennung,
            zweck=f"figur:{figur}",
            einwilligung={
                "zweck": "figur_aus_foto",
                "cloud_verarbeitung": get_settings().ai_aufgabe_vision.startswith("cloud:"),
                "text_version": EINWILLIGUNG_TEXT_VERSION,
                "zeit": jetzt().isoformat(),
                "foto_geloescht": True,
            },
        )
    )


def _guthaben_fehlt(ctx: Any, kosten: int) -> bool:
    return ctx.rolle in (Rolle.eltern, Rolle.benutzer) and (ctx.nutzer.konto is None or ctx.nutzer.konto.saldo < kosten)


@router.post("/figur-beschreibung", response_model=FigurBeschreibung)
async def figur_beschreibung(
    ctx: Anfrager,
    db: DB,
    request: Request,
    foto: Annotated[UploadFile, File()],
    figur: Annotated[str, Form(pattern=FIGUR_MUSTER)],
    einwilligung: Annotated[bool, Form()] = False,
):
    """Schritt 1: Foto → Beschreibungstext, den man ändern kann. Kostenlos; das Foto wird nicht gespeichert."""
    if ctx.rolle == Rolle.kind:
        return problem(403, "Das geht nur für Erwachsene.", request.url.path)
    if not einwilligung:
        return problem(422, "Bitte bestätige zuerst, dass du das Foto verwenden darfst.", request.url.path)
    if _guthaben_fehlt(ctx, FIGUR_KOSTEN):
        return problem(402, "Dein Guthaben reicht für eine Zeichnung nicht aus.", request.url.path)
    try:
        roh = await foto.read(foto_dienst.MAX_BYTES + 1)
        bild, mime = foto_dienst.pruefen_und_bereinigen(roh)
        del roh
        text, aufruf_id = await run_in_threadpool(
            foto_figur.beschreibung_aus_foto, db, bild, mime, figur, rolle=ctx.rolle, nutzer=ctx.nutzer.kennung
        )
    except foto_dienst.FotoFehler as exc:
        return problem(422, exc.meldung, request.url.path)
    except KiFehler as exc:
        return problem(exc.status, exc.meldung, request.url.path)
    finally:
        bild = b""
    _einwilligung_merken(db, ctx, figur)
    db.commit()
    return FigurBeschreibung(beschreibung=text, aufruf_id=aufruf_id)


@router.post("/figur-zeichnen", response_model=FigurZeichnung)
async def figur_zeichnen(
    ctx: Anfrager,
    db: DB,
    request: Request,
    figur: Annotated[str, Form(pattern=FIGUR_MUSTER)],
    beschreibung: Annotated[str, Form(max_length=foto_figur.MAX_BESCHREIBUNG)] = "",
    pose: Annotated[str, Form(pattern=r"^(wave|down|up)$")] = "wave",
    referenz_svg: Annotated[str, Form(max_length=120000)] = "",
    foto: Annotated[UploadFile | None, File()] = None,
    einwilligung: Annotated[bool, Form()] = False,
):
    """Schritt 2: Zeichnung aus Beschreibung (und Foto) oder – mit `referenz_svg` – eine weitere Haltung davon."""
    if ctx.rolle == Rolle.kind:
        return problem(403, "Das geht nur für Erwachsene.", request.url.path)
    ableiten = bool(referenz_svg.strip())
    if not ableiten and len(beschreibung.strip()) < 10:
        return problem(422, "Bitte beschreibe kurz, wie die Figur aussehen soll.", request.url.path)
    if foto is not None and not einwilligung:
        return problem(422, "Bitte bestätige zuerst, dass du das Foto verwenden darfst.", request.url.path)
    kosten = POSE_KOSTEN if ableiten else FIGUR_KOSTEN
    if _guthaben_fehlt(ctx, kosten):
        return problem(402, "Dein Guthaben ist aufgebraucht. Du kannst neue Credits bekommen.", request.url.path)
    bild = None
    try:
        if foto is not None and not ableiten:
            roh = await foto.read(foto_dienst.MAX_BYTES + 1)
            bild = foto_dienst.pruefen_und_bereinigen(roh)
            del roh
        z = await run_in_threadpool(
            foto_figur.zeichnen,
            db,
            figur,
            beschreibung.strip(),
            pose,
            bild=bild,
            referenz_svg=referenz_svg if ableiten else None,
            rolle=ctx.rolle,
            nutzer=ctx.nutzer.kennung,
        )
    except foto_dienst.FotoFehler as exc:
        return problem(422, exc.meldung, request.url.path)
    except KiFehler as exc:
        return problem(exc.status, exc.meldung, request.url.path)
    finally:
        bild = None
    if foto is not None and not ableiten:
        _einwilligung_merken(db, ctx, figur)
    if ctx.rolle in (Rolle.eltern, Rolle.benutzer):
        konten.buchen(
            db,
            ctx.nutzer,
            -kosten,
            BuchungsArt.verbrauch,
            "Weitere Haltung" if ableiten else "Figur aus Foto",
            bezug=f"ki:{z.aufruf_id}",
        )
    db.commit()
    return FigurZeichnung(svg=z.svg, pose=pose, aufruf_id=z.aufruf_id)


# ------------------------------------------------------------------ Story aus Text (WP-12)

STORY_KOSTEN = 5  # Credits je Vorschlag (docs/03 Nr. 152)


class StoryEingabe(BaseModel):
    model_config = ConfigDict(extra="forbid")

    text: Annotated[
        str,
        StringConstraints(
            strip_whitespace=True, min_length=story_aus_text.MIN_TEXT, max_length=story_aus_text.MAX_TEXT
        ),
    ]
    stufen: list[Literal["2-3", "4-5", "6-8"]] = ["4-5", "6-8"]
    personalisierung: dict[str, Any] = {}


class StoryVorschlagAus(BaseModel):
    titel: str
    seiten: list[dict[str, Any]]
    hinweise: list[str]
    aufruf_id: int


@router.post("/story-vorschlag", response_model=StoryVorschlagAus)
async def story_vorschlag(eingabe: StoryEingabe, db: DB, ctx: Anfrager, request: Request):
    """Text → Seitenvorschlag (noch keine Geschichte). Eltern und Benutzer bezahlen 5 Credits, der Admin nichts."""
    if ctx.rolle == Rolle.kind:
        return problem(403, "Das geht nur für Erwachsene.", request.url.path)
    if _guthaben_fehlt(ctx, STORY_KOSTEN):
        return problem(402, "Dein Guthaben reicht dafür nicht aus. Du kannst neue Credits bekommen.", request.url.path)
    try:
        v = await run_in_threadpool(
            story_aus_text.vorschlag,
            db,
            eingabe.text,
            eingabe.stufen,
            eingabe.personalisierung,
            rolle=ctx.rolle,
            nutzer=ctx.nutzer.kennung,
        )
    except KiFehler as exc:
        return problem(exc.status, exc.meldung, request.url.path)
    if ctx.rolle in (Rolle.eltern, Rolle.benutzer):
        konten.buchen(
            db, ctx.nutzer, -STORY_KOSTEN, BuchungsArt.verbrauch, "Geschichte aus Text", bezug=f"ki:{v.aufruf_id}"
        )
        db.commit()
    return StoryVorschlagAus(
        titel=v.titel,
        seiten=[{"name": s.name, "szene": s.szene, "hintergrund": s.hintergrund, "texte": s.texte} for s in v.seiten],
        hinweise=v.hinweise,
        aufruf_id=v.aufruf_id,
    )


# ------------------------------------------------------------------ Bild aus Text (Galerie)

BILD_KOSTEN = 3  # Credits je Bild aus Text (docs/03 Nr. 157)


class BildTextEingabe(BaseModel):
    model_config = ConfigDict(extra="forbid")

    bild_id: Annotated[str, StringConstraints(max_length=120)]
    text: Annotated[str, StringConstraints(strip_whitespace=True, min_length=5, max_length=1000)]


@router.post("/bild-vorschlag", response_model=OperationenAus)
def bild_vorschlag(eingabe: BildTextEingabe, db: DB, ctx: Anfrager, request: Request):
    """Beschreibung → Operationen, die ein leeres Galerie-Bild zur Szene machen (Katalog-Grafiken, kein neues SVG).

    Für Admin, Eltern und Benutzer (nicht Kindermodus). Der Vorschlag darf wie beim Admin einen Hintergrund wählen,
    denn ein neues Bild hat noch keinen. Eltern und Benutzer zahlen ``BILD_KOSTEN`` Credits, aber nur bei brauchbarem
    Ergebnis; ausgeführt (angewendet und gespeichert) wird im Browser.
    """
    if ctx.rolle == Rolle.kind:
        return problem(403, "Das geht im Kindermodus nicht.", request.url.path)
    bild = db.get(GalerieBild, eingabe.bild_id)
    if bild is None or not besitz.darf_aendern(bild.besitzer, ctx):
        return problem(404, "Dieses Bild gibt es leider nicht.", request.url.path)
    zahlt = ctx.rolle in (Rolle.eltern, Rolle.benutzer)
    if zahlt and (ctx.nutzer.konto is None or ctx.nutzer.konto.saldo < BILD_KOSTEN):
        return problem(402, "Dein Guthaben ist aufgebraucht. Du kannst neue Credits bekommen.", request.url.path)
    kat = ops.katalog(db)
    kontext = ops.kontext_paket(
        rolle=Rolle.admin,  # nur zum Zusammenstellen eines neuen Bildes (Hintergrund wählen)
        story=None,
        seite=bild.daten,
        seiten_nr=1,
        seiten_name=bild.titel,
        auswahl=[],
        bild="start",
        stufe="4-5",
        personalisierung={},
        kat=kat,
    )
    wunsch = (
        "Stelle aus den Katalog-Objekten ein ganzes Bild zusammen: wähle zuerst einen passenden Hintergrund (bg_…) "
        "und setze dann die passenden Figuren und Dinge sinnvoll verteilt hinein. Keine Texte. "
        f"Gewünschte Szene: {eingabe.text}"
    )
    try:
        e = aufrufen(
            db,
            KiArt.operationen,
            ops.nachrichten(kontext, wunsch, kat),
            rolle=Rolle.admin,
            nutzer=ctx.nutzer.kennung,
            wunsch=eingabe.text,
            kontext=kontext,
            json_antwort=True,
            temperatur=0.3,
        )
    except KiFehler as exc:
        return problem(exc.status, exc.meldung, request.url.path)
    erklaerung, gueltig, abgelehnt = ops.pruefen(e.json, bild.daten, Rolle.admin, kat)
    if not gueltig:
        return problem(
            502, "Aus der Beschreibung ist leider kein Bild geworden. Versuche es mit anderen Worten.", request.url.path
        )
    if zahlt:
        konten.buchen(db, ctx.nutzer, -BILD_KOSTEN, BuchungsArt.verbrauch, "Bild aus Text", bezug=f"ki:{e.aufruf_id}")
        db.commit()
    return OperationenAus(
        erklaerung=erklaerung, operationen=gueltig, abgelehnt=abgelehnt, aufruf_id=e.aufruf_id, kontext=kontext
    )
