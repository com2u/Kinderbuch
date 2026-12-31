"""Rollen (specs/06 §1) und Anmeldung (WP-24, docs/03 Nr. 146).

Zwei Betriebsarten (``AUTH_MODUS``):
- ``dev``: Die Rolle kommt aus dem Entwicklungs-Umschalter (Header ``X-Rolle``, Standard ``admin``).
- ``header``: Authelia meldet an, der Nginx Proxy Manager reicht ``Remote-User``, ``Remote-Groups``, ``Remote-Name``
  und ``Remote-Email`` weiter und schickt zusätzlich das gemeinsame Geheimnis ``X-Proxy-Secret``. Ohne dieses
  Geheimnis gelten die Header nicht (sie ließen sich sonst von jedem Gerät fälschen). ``X-Rolle`` darf dann nur auf
  **Kind** herabstufen.
"""

import hmac
from dataclasses import dataclass
from enum import StrEnum
from typing import Annotated

from fastapi import Depends, Header, HTTPException, Request
from sqlalchemy.orm import Session

from .config import get_settings
from .db import get_session
from .models.nutzer import Nutzer, NutzerRolle
from .services import konten

RANG = {"kind": 0, "benutzer": 1, "eltern": 2, "admin": 3}


class Rolle(StrEnum):
    admin = "admin"
    eltern = "eltern"
    benutzer = "benutzer"
    kind = "kind"


@dataclass
class Kontext:
    """Wer fragt an: Benutzer (im Entwicklungsmodus ein Platzhalter-Benutzer) und die geltende Rolle."""

    nutzer: Nutzer
    rolle: Rolle


def _gruppen(text: str | None) -> list[str]:
    return [g for g in (text or "").replace(";", ",").split(",") if g.strip()]


def _dev_rolle(x_rolle: str | None) -> Rolle:
    try:
        return Rolle(x_rolle or Rolle.admin)
    except ValueError:
        raise HTTPException(400, "Unbekannte Rolle.") from None


def _sso_kontext(request: Request, db: Session, x_rolle: str | None, x_proxy_secret: str | None) -> Kontext:
    s = get_settings()
    if s.auth_modus != "header":
        raise HTTPException(500, "Der Anmeldemodus ist falsch eingestellt.")
    geheim = s.auth_proxy_secret.get_secret_value() if s.auth_proxy_secret else ""
    if not geheim:
        raise HTTPException(503, "Die Anmeldung ist noch nicht eingerichtet (Proxy-Geheimnis fehlt).")
    if not x_proxy_secret or not hmac.compare_digest(x_proxy_secret.encode(), geheim.encode()):
        raise HTTPException(401, "Bitte melde dich an.")
    kennung = (request.headers.get(s.auth_header_user) or "").strip()
    if not kennung:
        raise HTTPException(401, "Bitte melde dich an.")
    nutzer = konten.anmelden(
        db,
        kennung[:120],
        (request.headers.get(s.auth_header_name) or "").strip(),
        (request.headers.get(s.auth_header_email) or "").strip() or None,
        _gruppen(request.headers.get(s.auth_header_gruppen)),
    )
    if not nutzer.aktiv:
        raise HTTPException(403, "Dieses Konto ist gesperrt.")
    rolle = Rolle(nutzer.rolle.value)
    # „Ansicht als …“ und Kindermodus schränken nur ein: eine niedrigere Rolle ist erlaubt, nie eine höhere
    if x_rolle in RANG and RANG[x_rolle] < RANG[rolle.value]:
        rolle = Rolle(x_rolle)
    return Kontext(nutzer, rolle)


def kontext(
    request: Request,
    db: Annotated[Session, Depends(get_session)],
    x_rolle: Annotated[str | None, Header()] = None,
    x_proxy_secret: Annotated[str | None, Header()] = None,
) -> Kontext:
    """Benutzer und Rolle dieser Anfrage (legt Benutzer und Konto bei Bedarf an)."""
    if get_settings().auth_modus == "dev":
        rolle = _dev_rolle(x_rolle)
        # Im Entwicklungsmodus gibt es je Rolle einen Platzhalter-Benutzer (mit eigenem Credit-Konto)
        nutzer_rolle = NutzerRolle.eltern if rolle == Rolle.kind else NutzerRolle(rolle.value)
        name = f"Entwicklung ({nutzer_rolle.value})"
        nutzer = konten.anmelden(db, f"dev-{nutzer_rolle.value}", name, None, [], nutzer_rolle)
        return Kontext(nutzer, rolle)
    return _sso_kontext(request, db, x_rolle, x_proxy_secret)


Anfrager = Annotated[Kontext, Depends(kontext)]


def aktuelle_rolle(
    request: Request,
    db: Annotated[Session, Depends(get_session)],
    x_rolle: Annotated[str | None, Header()] = None,
    x_proxy_secret: Annotated[str | None, Header()] = None,
) -> Rolle:
    """Nur die Rolle. Im Entwicklungsmodus ohne Datenbankzugriff."""
    if get_settings().auth_modus == "dev":
        return _dev_rolle(x_rolle)
    return _sso_kontext(request, db, x_rolle, x_proxy_secret).rolle


def nur_admin(rolle: Annotated[Rolle, Depends(aktuelle_rolle)]) -> Rolle:
    if rolle != Rolle.admin:
        raise HTTPException(403, "Das darf nur der Admin.")
    return rolle


Admin = Annotated[Rolle, Depends(nur_admin)]
