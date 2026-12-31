"""Projekt-Zugangsschlüssel (WP-08)

Revision ID: 0002
Revises: 0001
Erstellt: 2026-12-26
"""

from collections.abc import Sequence

import sqlalchemy as sa
from alembic import op

revision: str = "0002"
down_revision: str | None = "0001"
branch_labels: str | Sequence[str] | None = None
depends_on: str | Sequence[str] | None = None


def upgrade() -> None:
    # Bisher gibt es keine Projekte; die Spalte darf daher sofort Pflicht sein.
    with op.batch_alter_table("projekt") as batch:
        batch.add_column(sa.Column("zugang", sa.String(length=64), nullable=False))
        batch.create_unique_constraint(op.f("uq_projekt_zugang"), ["zugang"])


def downgrade() -> None:
    with op.batch_alter_table("projekt") as batch:
        batch.drop_constraint(op.f("uq_projekt_zugang"), type_="unique")
        batch.drop_column("zugang")
