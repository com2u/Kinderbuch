"""Benutzer und Credit-Konto (WP-24, docs/03 Nr. 146)

Revision ID: 0006
Revises: 0005
Erstellt: 2026-12-28
"""

from collections.abc import Sequence

import sqlalchemy as sa
from alembic import op

revision: str = "0006"
down_revision: str | None = "0005"
branch_labels: str | Sequence[str] | None = None
depends_on: str | Sequence[str] | None = None


def upgrade() -> None:
    op.create_table(
        "nutzer",
        sa.Column("id", sa.Integer(), primary_key=True),
        sa.Column("kennung", sa.String(120), nullable=False),
        sa.Column("name", sa.Text(), nullable=False),
        sa.Column("email", sa.String(254)),
        sa.Column(
            "rolle",
            sa.Enum(
                "admin", "eltern", "benutzer", name="nutzer_rolle", native_enum=False, length=32, create_constraint=True
            ),
            nullable=False,
        ),
        sa.Column("aktiv", sa.Boolean(), nullable=False),
        sa.Column("erstellt_am", sa.DateTime(timezone=True), nullable=False),
        sa.Column("letzter_login", sa.DateTime(timezone=True)),
    )
    op.create_index("ix_nutzer_kennung", "nutzer", ["kennung"], unique=True)
    op.create_table(
        "credit_konto",
        sa.Column("nutzer_id", sa.Integer(), sa.ForeignKey("nutzer.id", ondelete="CASCADE"), primary_key=True),
        sa.Column("saldo", sa.Integer(), nullable=False),
    )
    op.create_table(
        "credit_buchung",
        sa.Column("id", sa.Integer(), primary_key=True),
        sa.Column("nutzer_id", sa.Integer(), sa.ForeignKey("nutzer.id", ondelete="CASCADE"), nullable=False),
        sa.Column("betrag", sa.Integer(), nullable=False),
        sa.Column(
            "art",
            sa.Enum(
                "start",
                "gutschrift",
                "abzug",
                "kauf",
                "verbrauch",
                name="buchungs_art",
                native_enum=False,
                length=32,
                create_constraint=True,
            ),
            nullable=False,
        ),
        sa.Column("grund", sa.String(200), nullable=False),
        sa.Column("bezug", sa.Text()),
        sa.Column("saldo_danach", sa.Integer(), nullable=False),
        sa.Column("von_nutzer_id", sa.Integer(), sa.ForeignKey("nutzer.id", ondelete="SET NULL")),
        sa.Column("erstellt_am", sa.DateTime(timezone=True), nullable=False),
    )
    op.create_index("ix_credit_buchung_nutzer_id", "credit_buchung", ["nutzer_id"])


def downgrade() -> None:
    op.drop_table("credit_buchung")
    op.drop_table("credit_konto")
    op.drop_index("ix_nutzer_kennung", table_name="nutzer")
    op.drop_table("nutzer")
