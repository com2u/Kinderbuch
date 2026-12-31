"""Genre „Wissen“ entfällt (docs/03 Nr. 166)

Die Geschichten stehen jetzt in vier gut gefüllten Reihen (Reisen, Abenteuer, Familie & Freunde, Alltag). Die Prüfregel der Spalte bleibt unverändert
(sie erlaubt „wissen“ weiter, das Modell kennt den Wert aber nicht mehr); es ändern sich nur die Daten.

Revision ID: 0010
Revises: 0009
Erstellt: 2026-12-30
"""

from collections.abc import Sequence

import sqlalchemy as sa
from alembic import op

revision: str = "0010"
down_revision: str | None = "0009"
branch_labels: str | Sequence[str] | None = None
depends_on: str | Sequence[str] | None = None

# neue Zuordnung der mitgelieferten Geschichten: id → (bisheriges Genre, neues Genre); zugleich scripts/vorlayout_seed.mjs
NEU = {
    "meer": ("wissen", "reisen"),
    "afrika": ("wissen", "reisen"),
    "eis": ("wissen", "reisen"),
    "mondreise": ("abenteuer", "reisen"),
    "bauernhof": ("wissen", "abenteuer"),
    "stadt": ("wissen", "abenteuer"),
    "berufe": ("wissen", "alltag"),
    "zeit": ("wissen", "alltag"),
    "gutenacht": ("gute_nacht", "alltag"),
    "geburtstagsmorgen": ("geburtstag_feste", "familie"),
    "picknick": ("freunde", "familie"),
}
STANDARD = "alltag"  # eigene Geschichten, die noch „Wissen“ trugen


def upgrade() -> None:
    story = sa.table("story", sa.column("id", sa.String), sa.column("genre", sa.String))
    for sid, (alt, neu) in NEU.items():
        op.execute(story.update().where(story.c.id == sid).where(story.c.genre == alt).values(genre=neu))
    op.execute(story.update().where(story.c.genre == "wissen").values(genre=STANDARD))


def downgrade() -> None:
    """Die frühere Zuordnung lässt sich nicht aus den Daten herstellen; die neuen Werte bleiben gültig."""
