"""Katalog-Objekte nur für eine Geschichte (docs/03 Nr. 143)

Revision ID: 0005
Revises: 0004
Erstellt: 2026-12-28
"""

from collections.abc import Sequence

import sqlalchemy as sa
from alembic import op

revision: str = "0005"
down_revision: str | None = "0004"
branch_labels: str | Sequence[str] | None = None
depends_on: str | Sequence[str] | None = None


def upgrade() -> None:
    with op.batch_alter_table("katalog_objekt") as batch:
        batch.add_column(sa.Column("geschichte_id", sa.String(120), nullable=True))
        batch.create_index("ix_katalog_objekt_geschichte_id", ["geschichte_id"])


def downgrade() -> None:
    with op.batch_alter_table("katalog_objekt") as batch:
        batch.drop_index("ix_katalog_objekt_geschichte_id")
        batch.drop_column("geschichte_id")
