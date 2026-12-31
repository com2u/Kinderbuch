"""KI-Aufgabe „figur“ (individuelle Figur aus Foto, docs/03 Nr. 150)

Revision ID: 0008
Revises: 0007
Erstellt: 2026-12-28
"""

from collections.abc import Sequence

from alembic import op

revision: str = "0008"
down_revision: str | None = "0007"
branch_labels: str | Sequence[str] | None = None
depends_on: str | Sequence[str] | None = None

ALT = ("operationen", "svg", "variante", "version", "seiten_aufteilung", "szene", "tts", "vision")


def _werte(art: tuple[str, ...]) -> str:
    return "art IN (" + ", ".join(f"'{a}'" for a in art) + ")"


def upgrade() -> None:
    with op.batch_alter_table("ki_aufruf") as batch:
        batch.drop_constraint("ki_art", type_="check")
        batch.create_check_constraint("ki_art", _werte((*ALT, "figur")))


def downgrade() -> None:
    op.execute("DELETE FROM ki_aufruf WHERE art = 'figur'")
    with op.batch_alter_table("ki_aufruf") as batch:
        batch.drop_constraint("ki_art", type_="check")
        batch.create_check_constraint("ki_art", _werte(ALT))
