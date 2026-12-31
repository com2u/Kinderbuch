"""Migration und Rundreise gegen echtes PostgreSQL.

Läuft nur mit RPF_TEST_POSTGRES=1 (scripts/check.sh im Docker-Modus) und nutzt eine Wegwerf-Datenbank
auf dem Server aus DATABASE_URL. Die Entwicklungsdatenbank bleibt unberührt.
"""

import os
import uuid

import pytest
from alembic import command
from sqlalchemy import create_engine, text
from sqlalchemy.engine import make_url

from app.config import get_settings
from app.db import get_engine, session_factory
from app.services.seed import export_daten, import_daten
from tests.conftest import alembic_config

PG_URL = os.environ.get("DATABASE_URL", "")  # vor dem Umbiegen auf SQLite durch conftest gelesen

pytestmark = pytest.mark.skipif(
    os.environ.get("RPF_TEST_POSTGRES") != "1" or not PG_URL.startswith("postgresql"),
    reason="nur mit RPF_TEST_POSTGRES=1 und PostgreSQL in DATABASE_URL",
)


@pytest.fixture
def pg_db(monkeypatch):
    name = f"rpf_test_{uuid.uuid4().hex[:8]}"
    server = create_engine(make_url(PG_URL).set(database="postgres"), isolation_level="AUTOCOMMIT")
    with server.connect() as conn:
        conn.execute(text(f'CREATE DATABASE "{name}"'))
    monkeypatch.setenv("DATABASE_URL", make_url(PG_URL).set(database=name).render_as_string(hide_password=False))
    get_settings.cache_clear()
    get_engine.cache_clear()
    try:
        yield
    finally:
        get_engine().dispose()
        get_engine.cache_clear()
        with server.connect() as conn:
            conn.execute(text(f'DROP DATABASE IF EXISTS "{name}" WITH (FORCE)'))
        server.dispose()


def test_postgres_migration_und_rundreise(pg_db, daten_dir, tmp_path):
    cfg = alembic_config()
    command.upgrade(cfg, "head")
    command.check(cfg)

    with session_factory()() as db:
        bericht = import_daten(db, daten_dir)
        db.commit()
        assert len(bericht.neu) == 31 and bericht.seiten == 279
        export_daten(db, tmp_path)
    for quelle in sorted((daten_dir / "stories").glob("*.json")):
        assert (tmp_path / "stories" / quelle.name).read_bytes() == quelle.read_bytes(), quelle.name

    command.downgrade(cfg, "base")
