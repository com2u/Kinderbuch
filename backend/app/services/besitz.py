"""Besitz je Konto (docs/03 Nr. 151): Eltern und Benutzer sehen ihre eigenen Inhalte plus das, was allgemein ist.

``besitzer`` ist die Kennung des Kontos; leer heißt „allgemein“ (vom Admin, für alle sichtbar). Der Admin sieht und
verwaltet alles. Fremde Inhalte sind für alle anderen nicht vorhanden (404, nicht 403).
"""

from sqlalchemy import ColumnElement, or_

from ..rollen import Kontext, Rolle


def sichtbar(spalte, ctx: Kontext) -> ColumnElement[bool]:
    """Filter für Listen: eigene und allgemeine Inhalte (der Admin sieht alles)."""
    if ctx.rolle == Rolle.admin:
        return spalte.is_not(None) | spalte.is_(None)
    return or_(spalte.is_(None), spalte == ctx.nutzer.kennung)


def darf_sehen(besitzer: str | None, ctx: Kontext) -> bool:
    return ctx.rolle == Rolle.admin or besitzer is None or besitzer == ctx.nutzer.kennung


def darf_aendern(besitzer: str | None, ctx: Kontext) -> bool:
    """Allgemeine Inhalte ändert nur der Admin, eigene der Besitzer. Der Kindermodus ändert nichts."""
    if ctx.rolle == Rolle.admin:
        return True
    return ctx.rolle in (Rolle.eltern, Rolle.benutzer) and besitzer is not None and besitzer == ctx.nutzer.kennung


def besitzer_fuer_neues(ctx: Kontext) -> str | None:
    """Neue Inhalte des Admins sind allgemein, die von Eltern und Benutzern gehören ihrem Konto."""
    return None if ctx.rolle == Rolle.admin else ctx.nutzer.kennung
