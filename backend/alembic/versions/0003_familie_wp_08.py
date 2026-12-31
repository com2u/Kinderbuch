"""Zentrales Familienprofil (docs/03 Nr. 98)

Revision ID: 0003
Revises: 0002
Erstellt: 2026-12-26
"""

from collections.abc import Sequence

import sqlalchemy as sa
from alembic import op

revision: str = "0003"
down_revision: str | None = "0002"
branch_labels: str | Sequence[str] | None = None
depends_on: str | Sequence[str] | None = None


def upgrade() -> None:
    op.create_table(
        "familie",
        sa.Column("id", sa.Integer(), nullable=False),
        sa.Column("zugang", sa.String(length=64), nullable=False),
        sa.Column("personalisierung", sa.JSON(), nullable=False),
        sa.Column("erstellt_am", sa.DateTime(timezone=True), nullable=False),
        sa.PrimaryKeyConstraint("id", name=op.f("pk_familie")),
        sa.UniqueConstraint("zugang", name=op.f("uq_familie_zugang")),
    )


def downgrade() -> None:
    op.drop_table("familie")
