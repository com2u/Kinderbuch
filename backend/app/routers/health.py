"""GET /api/health – Lebenszeichen der API und Zustand der Abhängigkeiten."""

import asyncio
import logging
from typing import Literal

from fastapi import APIRouter
from pydantic import BaseModel
from redis.asyncio import Redis

from .. import __version__
from ..config import get_settings
from ..db import ping_db
from ..jobs.worker import HEALTH_KEY

log = logging.getLogger(__name__)
router = APIRouter(tags=["health"])

Zustand = Literal["ok", "fehler"]


class Health(BaseModel):
    status: Literal["ok", "eingeschraenkt"]
    version: str
    db: Zustand
    redis: Zustand
    worker: Zustand


async def check_db() -> Zustand:
    try:
        await asyncio.wait_for(asyncio.to_thread(ping_db), get_settings().health_timeout)
        return "ok"
    except Exception as exc:
        log.warning("Datenbank nicht erreichbar", extra={"grund": repr(exc)})
        return "fehler"


async def check_redis_and_worker() -> tuple[Zustand, Zustand]:
    settings = get_settings()
    client = Redis.from_url(
        settings.redis_url,
        socket_timeout=settings.health_timeout,
        socket_connect_timeout=settings.health_timeout,
    )
    try:
        await client.ping()
        worker_alive = await client.exists(HEALTH_KEY)
        return "ok", "ok" if worker_alive else "fehler"
    except Exception as exc:
        log.warning("Redis nicht erreichbar", extra={"grund": repr(exc)})
        return "fehler", "fehler"
    finally:
        await client.aclose()


@router.get("/health", response_model=Health)
async def health() -> Health:
    db, (redis, worker) = await asyncio.gather(check_db(), check_redis_and_worker())
    status = "ok" if db == redis == worker == "ok" else "eingeschraenkt"
    return Health(status=status, version=__version__, db=db, redis=redis, worker=worker)
