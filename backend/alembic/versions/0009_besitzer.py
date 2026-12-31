"""Besitz je Konto (docs/03 Nr. 151)

Revision ID: 0009
Revises: 0008
Erstellt: 2026-12-28
"""

from collections.abc import Sequence

import sqlalchemy as sa
from alembic import op

revision: str = "0009"
down_revision: str | None = "0008"
branch_labels: str | Sequence[str] | None = None
depends_on: str | Sequence[str] | None = None

TABELLEN = ("familie", "story", "galerie_bild", "katalog_objekt")


def upgrade() -> None:
    for tabelle in TABELLEN:
        with op.batch_alter_table(tabelle) as batch:
            batch.add_column(sa.Column("besitzer", sa.String(120), nullable=True))
            batch.create_index(f"ix_{tabelle}_besitzer", ["besitzer"], unique=tabelle == "familie")
    with op.batch_alter_table("projekt") as batch:
        batch.alter_column("nutzer_id", existing_type=sa.String(80), type_=sa.String(120), existing_nullable=True)
        batch.create_index("ix_projekt_nutzer_id", ["nutzer_id"])


def downgrade() -> None:
    with op.batch_alter_table("projekt") as batch:
        batch.drop_index("ix_projekt_nutzer_id")
        batch.alter_column("nutzer_id", existing_type=sa.String(120), type_=sa.String(80), existing_nullable=True)
    for tabelle in reversed(TABELLEN):
        with op.batch_alter_table(tabelle) as batch:
            batch.drop_index(f"ix_{tabelle}_besitzer")
            batch.drop_column("besitzer")
