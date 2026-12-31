"""Prompt → Operationen (specs/06 §6, specs/08 §3–4; WP-10).

Die KI antwortet nie frei, sondern mit einer Liste von Operationen. Diese werden gegen die Seite und die Rechte
der Rolle geprüft; die App zeigt sie als Vorschau („Annehmen / Verwerfen“, docs/03 Nr. 95) und führt sie aus.
"""

import json
from functools import lru_cache
from pathlib import Path
from typing import Annotated, Any, Literal

from pydantic import BaseModel, ConfigDict, Field, TypeAdapter, ValidationError

from ..config import get_settings
from ..rollen import Rolle

Bild = Literal["start", "ende", "beide"]
Stufe = Literal["2-3", "4-5", "6-8"]


class _Op(BaseModel):
    model_config = ConfigDict(extra="ignore")


class Position(BaseModel):
    x: float
    y: float
    s: float | None = None


class Transform(_Op):
    op: Literal["transform"]
    id: str
    bild: Bild = "beide"
    x: float | None = None
    y: float | None = None
    s: float | None = None
    r: float | None = None
    o: float | None = None


class SetVariant(_Op):
    op: Literal["set_variant"]
    id: str
    achse: str
    wert: str | int | float | bool


class AddInstance(_Op):
    op: Literal["add_instance"]
    katalog: str
    variante: dict[str, str | int | float | bool] = Field(default_factory=dict)
    position: Position | None = None
    ebene: float | None = None


class AddText(_Op):
    op: Literal["add_text"]
    typ: Literal["erzaehl", "blase", "wissen"]
    text: str = Field(min_length=1, max_length=600)
    position: Position | None = None
    sprecher: str | None = None


class SetText(_Op):
    op: Literal["set_text"]
    id: str  # „t0“, „t1“ … wie im Kontext
    stufe: Stufe | None = None
    text: str = Field(min_length=1, max_length=600)


class Delete(_Op):
    op: Literal["delete"]
    id: str


class Copy(_Op):
    op: Literal["copy"]
    id: str


class Reorder(_Op):
    op: Literal["reorder"]
    id: str
    ebene: float


class SetBackground(_Op):
    op: Literal["set_background"]
    katalog: str


Operation = Annotated[
    Transform | SetVariant | AddInstance | AddText | SetText | Delete | Copy | Reorder | SetBackground,
    Field(discriminator="op"),
]
_OPERATION = TypeAdapter(Operation)

# Kommen mit WP-11/12 (neue Grafiken und Seiten per KI)
SPAETER = {"generate_object", "new_version", "derive_variant", "new_page", "copy_page"}

# Rollenfilter (specs/06 §2 und §6.2)
ERLAUBT: dict[Rolle, set[str]] = {
    Rolle.admin: {"transform", "set_variant", "add_instance", "add_text", "set_text", "delete", "copy", "reorder",
                  "set_background"},
    Rolle.eltern: {"transform", "set_variant", "add_instance", "add_text", "set_text", "delete", "copy"},
    Rolle.benutzer: {"transform", "set_variant", "add_instance", "add_text", "set_text", "delete", "copy"},
    Rolle.kind: set(),
}  # fmt: skip


@lru_cache
def _katalog_datei() -> dict[str, dict[str, Any]]:
    pfad = Path(get_settings().data_dir) / "katalog" / "platzhalter.json"
    return {o["id"]: o for o in json.loads(pfad.read_text(encoding="utf-8"))["objekte"]}


def katalog(session: Any = None) -> dict[str, dict[str, Any]]:
    """Katalog für Kontext und Prüfung: aus der Datenbank (inkl. neuer Objekte), sonst aus der Platzhalter-Liste."""
    if session is not None:
        from ..models import KatalogObjekt
        from ..models.typen import ObjektStatus

        aus_db = {
            o.id: {"id": o.id, "name": o.name, "kategorie": o.kategorie.value, "varianten": o.varianten_achsen or {}}
            for o in session.query(KatalogObjekt).filter(KatalogObjekt.status != ObjektStatus.gesperrt)
        }
        if aus_db:
            return aus_db
    return _katalog_datei()


# ------------------------------------------------------------------ Kontext-Paket (specs/06 §6.1, specs/08 §3)


def _werte(o: dict[str, Any], bild: str) -> dict[str, Any]:
    basis = {"x": 0, "y": 0, "s": 1, "r": 0, "o": 1, **(o.get("at") or {})}
    werte = {**basis, **(o.get("start" if bild == "start" else "end") or {})}
    if werte.get("geo"):
        return {"geo": werte["geo"]}
    return {k: round(float(werte[k]), 1) for k in ("x", "y", "s", "r", "o")}


def _text(t: dict[str, Any], stufe: str) -> str:
    tx = t.get("text")
    if isinstance(tx, str):
        return tx
    return tx.get(stufe) or next(iter(tx.values()), "")


MAX_OBJEKTE = 40


def kontext_paket(
    *,
    rolle: Rolle,
    story: dict[str, Any] | None,
    seite: dict[str, Any],
    seiten_nr: int,
    seiten_name: str,
    auswahl: list[str],
    bild: str,
    stufe: str,
    personalisierung: dict[str, Any],
    kat: dict[str, dict[str, Any]] | None = None,
) -> dict[str, Any]:
    kat = kat if kat is not None else katalog()
    objekte = seite.get("objekte", [])
    if len(objekte) > MAX_OBJEKTE:  # nur Auswahl, Nachbarn und Hintergründe
        nah: set[str] = set(auswahl)
        mitten = [_werte(o, bild) for o in objekte if o["id"] in auswahl]
        for o in objekte:
            w = _werte(o, bild)
            if str(o.get("objekt", "")).startswith("bg_") or any(
                "x" in m and "x" in w and abs(m["x"] - w["x"]) + abs(m["y"] - w["y"]) < 80 for m in mitten
            ):
                nah.add(o["id"])
        objekte = [o for o in objekte if o["id"] in nah]
    return {
        "rolle": rolle.value,
        "stil": "Klare Linien v0.2 (farbige Kontur, Kopf 1/3, Punkt+Glanz, Schlagschatten, kräftige Palette, Schraffur)",
        "story": {
            k: story.get(k) for k in ("id", "titel", "refrain", "erzaehlform", "besetzung") if story and story.get(k)
        },
        "seite": {
            "nr": seiten_nr,
            "name": seiten_name,
            "szene": seite.get("hintergrund", ""),
            "animation": seite.get("animation", ""),
            "bild": bild,
        },
        "objekte": [
            {
                "id": o["id"],
                "katalog": o.get("objekt"),
                "name": kat.get(o.get("objekt"), {}).get("name", o.get("objekt")),
                **({"variante": o["p"]} if o.get("p") else {}),
                "ebene": o.get("layer", 2),
                "start": _werte(o, "start"),
                "ende": _werte(o, "ende"),
                **({"platzhalter": o["slot"]} if o.get("slot") else {}),
                **({"bedingung": o["cond"]} if o.get("cond") else {}),
                **({"gesperrt": o["lock"]} if o.get("lock") else {}),
            }
            for o in objekte
        ],
        "texte": [
            {
                "id": f"t{i}",
                "typ": t.get("typ"),
                "text": _text(t, stufe),
                **({"sprecher": t["sprecher"]} if t.get("sprecher") else {}),
                "x": t.get("x"),
                "y": t.get("y"),
                **({"zeigen": t["zeigen"]} if t.get("zeigen") else {}),
            }
            for i, t in enumerate(seite.get("texte", []))
        ],
        "auswahl": auswahl,
        # keine Namen: nur Merkmale, die für die Szene wichtig sind (specs/10 §1)
        "personalisierung": {
            k: personalisierung[k] for k in ("alter", "tier", "eltern", "stufe") if k in personalisierung
        },
    }


def katalog_text(kat: dict[str, dict[str, Any]] | None = None) -> str:
    zeilen = []
    for o in (kat if kat is not None else katalog()).values():
        v = "; ".join(f"{a}: {', '.join(map(str, w))}" for a, w in o["varianten"].items())
        zeilen.append(f"- {o['id']} ({o['name']}, {o['kategorie']}){f' – Varianten: {v}' if v else ''}")
    return "\n".join(zeilen)


SYSTEM = """Du bist der Assistent im Seiten-Editor einer App für personalisierte Kinderbücher.
Du änderst die aktuelle Seite NICHT selbst, sondern antwortest ausschließlich mit JSON:
{"erklaerung": "<ein kurzer deutscher Satz für die Oberfläche>", "operationen": [ ... ]}

Seite: Koordinaten in mm auf A4 quer (Breite 297, Höhe 210), Ursprung oben links; x nach rechts, y nach unten.
Der Ursprung eines Objekts ist sein Fußpunkt (Mitte unten). Hintergründe (katalog bg_…) füllen die Seite.
Jede Seite hat ein Startbild und ein Endbild; das Video morpht dazwischen. „bild“ in transform: "start", "ende"
oder "beide". Nimm "beide", wenn der Wunsch keine Bewegung/Animation meint; meint er eine Bewegung oder das Ende,
nimm "ende"; ist im Kontext seite.bild = "ende", gilt der Wunsch im Zweifel für das Endbild.
s = Skalierung (1 = Originalgröße; „größer“ ≈ ×1,3, „viel größer“ ≈ ×1,7), r = Drehung in Grad, o = Deckkraft 0..1.
Ebenen: 0 Hintergrund, 1 fern/mittel, 2 Figuren, 3 Vordergrund, 4 Einblendungen (Kommazahlen erlaubt).
„Auswahl“ im Kontext ist der Bezug für Wörter wie „das“, „es“, „ihn“. Ohne Auswahl bezieht sich der Wunsch auf die Seite.
Namen von Personen stehen als Platzhalter da (z. B. {kind.name}); verwende sie genauso.

Erlaubte Operationen (verwende nur IDs aus dem Kontext; neue Objekte nur aus dem Katalog):
- {"op":"transform","id":ID,"bild":"start|ende|beide","x":..,"y":..,"s":..,"r":..,"o":..}  (nur geänderte Werte, absolut)
- {"op":"set_variant","id":ID,"achse":ACHSE,"wert":WERT}  (nur Achsen/Werte aus dem Katalog)
- {"op":"add_instance","katalog":KATALOG_ID,"variante":{...},"position":{"x":..,"y":..,"s":..},"ebene":..}
  (für mehrere gleiche Objekte mehrere add_instance)
- {"op":"add_text","typ":"erzaehl|blase|wissen","text":"...","position":{"x":..,"y":..},"sprecher":ID}
- {"op":"set_text","id":"t0","stufe":"4-5","text":"..."}
- {"op":"delete","id":ID} · {"op":"copy","id":ID} · {"op":"reorder","id":ID,"ebene":..}
- {"op":"set_background","katalog":"bg_…"}
Wenn ein Wunsch nicht passt oder unklar ist: "operationen": [] und erkläre kurz, warum.
Neue Grafiken oder neue Seiten kannst du noch nicht erzeugen – sage das in der Erklärung.

Katalog:
"""


def nachrichten(
    kontext: dict[str, Any], prompt: str, kat: dict[str, dict[str, Any]] | None = None
) -> list[dict[str, str]]:
    return [
        {"role": "system", "content": SYSTEM + katalog_text(kat)},
        {"role": "user", "content": f"Kontext:\n{json.dumps(kontext, ensure_ascii=False)}\n\nWunsch: {prompt}"},
    ]


# ------------------------------------------------------------------ Prüfung und Rollenfilter


def _abgelehnt(roh: Any, grund: str) -> dict[str, Any]:
    return {"operation": roh, "grund": grund}


def pruefen(
    antwort: Any, seite: dict[str, Any], rolle: Rolle, kat: dict[str, dict[str, Any]] | None = None
) -> tuple[str, list[dict[str, Any]], list[dict[str, Any]]]:
    """→ (Erklärung, gültige Operationen, abgelehnte mit Grund)."""
    if not isinstance(antwort, dict):
        return "", [], [_abgelehnt(antwort, "Die Antwort hatte nicht das erwartete Format.")]
    erklaerung = str(antwort.get("erklaerung") or "").strip()[:300]
    roh = antwort.get("operationen") or []
    if not isinstance(roh, list):
        return erklaerung, [], [_abgelehnt(roh, "Die Operationen fehlen.")]

    kat = kat if kat is not None else katalog()
    objekte = {o["id"]: o for o in seite.get("objekte", [])}
    texte = {f"t{i}" for i in range(len(seite.get("texte", [])))}
    gueltig: list[dict[str, Any]] = []
    abgelehnt: list[dict[str, Any]] = []
    erlaubt = ERLAUBT.get(rolle, set())

    for r in roh:
        name = r.get("op") if isinstance(r, dict) else None
        if name in SPAETER:
            abgelehnt.append(
                _abgelehnt(r, "Neue Grafiken erzeugst du im Katalog („✨ Mit KI“); neue Seiten kommen später.")
            )
            continue
        try:
            op = _OPERATION.validate_python(r)
        except ValidationError:
            abgelehnt.append(_abgelehnt(r, "Diese Operation kennt der Editor nicht."))
            continue
        if op.op not in erlaubt:
            abgelehnt.append(_abgelehnt(r, "Das ist für diese Rolle nicht erlaubt."))
            continue
        grund = _pruefe_eine(op, objekte, texte, kat, rolle)
        if grund:
            abgelehnt.append(_abgelehnt(r, grund))
        else:
            gueltig.append(op.model_dump(exclude_none=True))
    return erklaerung, gueltig, abgelehnt


def _pruefe_eine(op: BaseModel, objekte: dict, texte: set[str], kat: dict, rolle: Rolle) -> str | None:
    def objekt(oid: str) -> dict | None:
        return objekte.get(oid)

    if isinstance(op, Transform | SetVariant | Delete | Copy | Reorder):
        o = objekt(op.id)
        if o is None:
            return f"Ein Objekt „{op.id}“ gibt es auf dieser Seite nicht."
        hintergrund = str(o.get("objekt", "")).startswith("bg_")
        if rolle != Rolle.admin and (hintergrund or o.get("lock")) and not isinstance(op, Copy):
            return "Dieses Objekt ist gesperrt."
        if isinstance(op, Delete) and rolle != Rolle.admin and not o.get("neu"):
            return "Objekte aus der Geschichte können nur ausgeblendet, nicht gelöscht werden."
    if isinstance(op, Transform):
        o = objekte[op.id]
        if o.get("lock") == "alle" or any((o.get(k) or {}).get("geo") for k in ("at", "start", "end")):
            return "Dieses Objekt ist fest an seinem Platz."
        if (op.x is not None and not -100 <= op.x <= 400) or (op.y is not None and not -100 <= op.y <= 320):
            return "Die neue Position liegt zu weit außerhalb der Seite."
        if op.s is not None and not 0.05 <= op.s <= 10:
            return "Diese Größe ist nicht möglich."
        if op.o is not None and not 0 <= op.o <= 1:
            return "Die Deckkraft muss zwischen 0 und 1 liegen."
        if all(v is None for v in (op.x, op.y, op.s, op.r, op.o)):
            return "Es wurde nichts verändert."
    if isinstance(op, SetVariant):
        achsen = kat.get(objekte[op.id].get("objekt"), {}).get("varianten", {})
        if op.achse not in achsen:
            return f"„{op.achse}“ ist bei diesem Objekt nicht einstellbar."
        if op.wert not in achsen[op.achse] and str(op.wert) not in map(str, achsen[op.achse]):
            return f"„{op.wert}“ gibt es bei „{op.achse}“ nicht."
    if isinstance(op, AddInstance):
        if op.katalog not in kat:
            return f"„{op.katalog}“ gibt es im Katalog nicht."
        if op.katalog.startswith("bg_") and rolle != Rolle.admin:
            return "Hintergründe ändert nur der Admin."
    if isinstance(op, SetBackground) and (op.katalog not in kat or not op.katalog.startswith("bg_")):
        return f"„{op.katalog}“ ist kein Hintergrund im Katalog."
    if isinstance(op, SetText) and op.id not in texte:
        return f"Einen Text „{op.id}“ gibt es auf dieser Seite nicht."
    if isinstance(op, Reorder) and not 0 <= op.ebene <= 5:
        return "Diese Ebene gibt es nicht."
    return None
