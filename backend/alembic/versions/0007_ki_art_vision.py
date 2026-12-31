"""KI-Aufgabe „vision“ (Foto → Avatar-Merkmale, docs/03 Nr. 148)

Revision ID: 0007
Revises: 0006
Erstellt: 2026-12-28
"""

from collections.abc import Sequence

from alembic import op

revision: str = "0007"
down_revision: str | None = "0006"
branch_labels: str | Sequence[str] | None = None
depends_on: str | Sequence[str] | None = None

ALT = ("operationen", "svg", "variante", "version", "seiten_aufteilung", "szene", "tts")


def _werte(art: tuple[str, ...]) -> str:
    return "art IN (" + ", ".join(f"'{a}'" for a in art) + ")"


def upgrade() -> None:
    with op.batch_alter_table("ki_aufruf") as batch:
        batch.drop_constraint("ki_art", type_="check")
        batch.create_check_constraint("ki_art", _werte((*ALT, "vision")))


def downgrade() -> None:
    op.execute("DELETE FROM ki_aufruf WHERE art = 'vision'")
    with op.batch_alter_table("ki_aufruf") as batch:
        batch.drop_constraint("ki_art", type_="check")
        batch.create_check_constraint("ki_art", _werte(ALT))
