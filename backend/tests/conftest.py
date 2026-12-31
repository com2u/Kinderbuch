from pathlib import Path

import pytest
from alembic import command
from alembic.config import Config
from fastapi.testclient import TestClient

from app.config import get_settings
from app.db import get_engine, session_factory


@pytest.fixture(autouse=True)
def _test_settings(monkeypatch, tmp_path):
    """Jeder Test bekommt SQLite im Temp-Ordner und eine nicht erreichbare Redis-Adresse."""
    monkeypatch.setenv("DATABASE_URL", f"sqlite:///{tmp_path / 'test.db'}")
    monkeypatch.setenv("REDIS_URL", "redis://127.0.0.1:1/0")
    monkeypatch.setenv("HEALTH_TIMEOUT", "0.5")
    get_settings.cache_clear()
    get_engine.cache_clear()
    yield
    get_settings.cache_clear()
    get_engine.cache_clear()


@pytest.fixture
def client():
    from app.main import create_app

    with TestClient(create_app(), raise_server_exceptions=False) as c:
        yield c


BACKEND = Path(__file__).resolve().parents[1]
DATA_DIR = BACKEND.parent / "data"


def alembic_config() -> Config:
    return Config(str(BACKEND / "alembic.ini"))


@pytest.fixture
def db():
    """Leere Datenbank (SQLite im Temp-Ordner), per Alembic-Migration aufgebaut."""
    command.upgrade(alembic_config(), "head")
    with session_factory()() as session:
        yield session


@pytest.fixture
def daten_dir() -> Path:
    return DATA_DIR
