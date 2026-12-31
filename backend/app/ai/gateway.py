"""KI-Gateway (specs/08 §2, WP-09): ein Einstieg für alle KI-Aufrufe.

Ablauf je Aufruf: Rolle prüfen → Moderation → Namen ersetzen → Tageslimit → Anbieter (Cloud/lokal je Aufgabe) →
Protokoll in `ki_aufruf` (immer, auch bei Ablehnung oder Fehler).
"""

import hashlib
import json
import logging
from dataclasses import dataclass
from datetime import UTC, datetime, time
from typing import Any

from sqlalchemy import func, select
from sqlalchemy.orm import Session

from ..config import get_settings
from ..models import KiAufruf
from ..models.typen import KiArt
from ..rollen import Rolle
from . import anbieter
from .anbieter import Antwort, KiFehler, Ziel
from .schutz import anonymisieren, moderieren

log = logging.getLogger(__name__)


@dataclass
class Ergebnis:
    text: str
    json: Any | None
    aufruf_id: int
    modell: str
    kosten: float | None
    dauer: float


def heutige_kosten(session: Session) -> float:
    beginn = datetime.combine(datetime.now(UTC).date(), time.min, tzinfo=UTC)
    summe = session.scalar(select(func.coalesce(func.sum(KiAufruf.kosten), 0)).where(KiAufruf.erstellt_am >= beginn))
    return float(summe or 0)


def _protokoll(session: Session, **felder: Any) -> KiAufruf:
    eintrag = KiAufruf(**felder)
    session.add(eintrag)
    session.commit()  # das Protokoll bleibt auch erhalten, wenn danach etwas schiefgeht
    return eintrag


def _ohne_bilder(nachrichten: list[dict[str, Any]]) -> list[dict[str, Any]]:
    """Fotos gehören nie ins Protokoll (specs/10): Bilddaten durch einen Hinweis ersetzen."""
    neu = []
    for n in nachrichten:
        inhalt = n.get("content")
        if isinstance(inhalt, list):
            teile = [
                {
                    "type": "image_url",
                    "image_url": {"url": f"[Foto nicht gespeichert, {len(str(t.get('image_url')))} Zeichen]"},
                }
                if t.get("type") == "image_url"
                else t
                for t in inhalt
            ]
            n = {**n, "content": teile}
        neu.append(n)
    return neu


def _nutzertext(nachrichten: list[dict[str, Any]]) -> str:
    teile = []
    for n in nachrichten:
        if n.get("role") != "user":
            continue
        c = n.get("content")
        teile.append(c if isinstance(c, str) else " ".join(t.get("text", "") for t in c if isinstance(t, dict)))
    return "\n".join(teile)


def aufrufen(
    session: Session,
    art: KiArt,
    nachrichten: list[dict[str, Any]],
    *,
    rolle: Rolle,
    nutzer: str | None = None,
    namen: dict[str, str] | None = None,
    wunsch: str | None = None,
    kontext: Any = None,
    json_antwort: bool = False,
    temperatur: float | None = None,
    max_tokens: int | None = None,
) -> Ergebnis:
    """Führt einen KI-Aufruf aus und protokolliert ihn. Wirft KiFehler mit einem Satz für die Oberfläche.

    `wunsch`: der eigentliche Wunsch des Nutzers – nur er wird moderiert (nicht das mitgeschickte Kontext-Paket).
    Fehlt er, werden alle Nutzer-Nachrichten moderiert.
    """
    settings = get_settings()
    gesendet = anonymisieren(nachrichten, namen or {})
    prompt = json.dumps(_ohne_bilder(gesendet), ensure_ascii=False)
    kontext_hash = (
        hashlib.sha256(json.dumps(kontext, sort_keys=True, default=str).encode()).hexdigest() if kontext else None
    )
    basis = {"rolle": rolle.value, "nutzer": nutzer, "art": art, "prompt": prompt, "kontext_hash": kontext_hash}

    try:
        ziel: Ziel = anbieter.ziel_fuer(art)
    except KiFehler as exc:
        _protokoll(session, **basis, modell="?", status="fehler", antwort={"fehler": exc.technisch or exc.meldung})
        raise

    # Fotos an die Cloud nur mit eingeschaltetem Testschalter (docs/03 Nr. 89, 148)
    mit_foto = any(
        isinstance(n.get("content"), list) and any(t.get("type") == "image_url" for t in n["content"])
        for n in nachrichten
    )
    if (art == KiArt.vision or (art == KiArt.figur and mit_foto)) and ziel.anbieter == "cloud":
        foto_cloud_aus = not settings.ai_foto_cloud_test
    else:
        foto_cloud_aus = False
    if foto_cloud_aus:
        _protokoll(session, **basis, modell=ziel.kennung, status="abgelehnt", antwort={"grund": "foto_test_aus"})
        raise KiFehler(403, "Fotos dürfen zurzeit nicht an die Cloud-KI geschickt werden. Der Test ist ausgeschaltet.")

    # Rolle: vorerst nur Admin (docs/03 Nr. 90); Fotos → Avatar dürfen auch Eltern und Benutzer (Credits, Nr. 148)
    if rolle != Rolle.admin and art not in (KiArt.vision, KiArt.figur, KiArt.seiten_aufteilung):
        _protokoll(session, **basis, modell=ziel.kennung, status="abgelehnt", antwort={"grund": "rolle"})
        raise KiFehler(403, "Die KI ist vorerst nur für Admins freigeschaltet.")

    moderation = moderieren(wunsch if wunsch is not None else _nutzertext(gesendet))
    if not moderation["erlaubt"]:
        _protokoll(session, **basis, modell=ziel.kennung, status="abgelehnt", moderation=moderation, antwort={})
        raise KiFehler(422, "Diesen Wunsch können wir in einem Kinderbuch leider nicht umsetzen.")

    if settings.ai_tageslimit > 0 and heutige_kosten(session) >= settings.ai_tageslimit:
        _protokoll(
            session, **basis, modell=ziel.kennung, status="abgelehnt", moderation=moderation, antwort={"grund": "limit"}
        )
        raise KiFehler(429, "Das KI-Budget für heute ist aufgebraucht. Morgen geht es weiter.")

    try:
        antwort: Antwort = anbieter.chat(
            ziel, gesendet, json_antwort=json_antwort, temperatur=temperatur, max_tokens=max_tokens
        )
    except KiFehler as exc:
        _protokoll(
            session,
            **basis,
            modell=ziel.kennung,
            status="fehler",
            moderation=moderation,
            antwort={"fehler": exc.technisch or exc.meldung},
        )
        log.warning(
            "KI-Aufruf fehlgeschlagen", extra={"art": art.value, "modell": ziel.kennung, "grund": exc.technisch}
        )
        raise

    geparst = None
    status = "ok"
    if json_antwort:
        try:
            geparst = json.loads(antwort.text)
        except json.JSONDecodeError:
            status = "ungueltig"
    eintrag = _protokoll(
        session,
        **basis,
        modell=f"{ziel.anbieter}:{antwort.modell}",
        status=status,
        moderation=moderation,
        antwort={
            "text": antwort.text,
            "eingabe_tokens": antwort.eingabe_tokens,
            "ausgabe_tokens": antwort.ausgabe_tokens,
        },
        kosten=antwort.kosten,
        dauer=round(antwort.dauer, 3),
    )
    log.info(
        "KI-Aufruf",
        extra={
            "art": art.value,
            "modell": eintrag.modell,
            "kosten": antwort.kosten,
            "dauer": eintrag.dauer,
            "status": status,
        },
    )
    if status == "ungueltig":
        raise KiFehler(502, "Die KI hat keine verwertbare Antwort geschickt. Bitte versuche es noch einmal.")
    return Ergebnis(antwort.text, geparst, eintrag.id, eintrag.modell, antwort.kosten, eintrag.dauer)
