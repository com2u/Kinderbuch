"""Datenbank-Anbindung (SQLAlchemy 2). Tabellen: app/models/."""

from collections.abc import Iterator
from functools import lru_cache

from sqlalchemy import Engine, MetaData, create_engine, event, text
from sqlalchemy.orm import DeclarativeBase, Session, sessionmaker

from .config import get_settings

# Feste Namen für Constraints, damit Alembic-Migrationen auf SQLite und PostgreSQL gleich aussehen
NAMING = {
    "ix": "ix_%(table_name)s_%(column_0_N_name)s",
    "uq": "uq_%(table_name)s_%(column_0_N_name)s",
    "ck": "ck_%(table_name)s_%(constraint_name)s",
    "fk": "fk_%(table_name)s_%(column_0_name)s_%(referred_table_name)s",
    "pk": "pk_%(table_name)s",
}


class Base(DeclarativeBase):
    """Basisklasse für alle Tabellen."""

    metadata = MetaData(naming_convention=NAMING)


@lru_cache
def get_engine() -> Engine:
    settings = get_settings()
    url = settings.database_url
    kwargs: dict = {"pool_pre_ping": True}
    if url.startswith("sqlite"):
        kwargs["connect_args"] = {"check_same_thread": False}
    else:
        kwargs["connect_args"] = {"connect_timeout": max(1, int(settings.health_timeout))}
    engine = create_engine(url, **kwargs)
    if url.startswith("sqlite"):
        # SQLite prüft Fremdschlüssel nur auf Wunsch – wir wollen dasselbe Verhalten wie PostgreSQL
        event.listen(engine, "connect", lambda conn, _: conn.execute("PRAGMA foreign_keys=ON"))
    return engine


def session_factory() -> sessionmaker[Session]:
    return sessionmaker(bind=get_engine(), expire_on_commit=False)


def get_session() -> Iterator[Session]:
    with session_factory()() as session:
        yield session


def ping_db() -> None:
    """Wirft eine Ausnahme, wenn die Datenbank nicht erreichbar ist."""
    with get_engine().connect() as conn:
        conn.execute(text("SELECT 1"))
