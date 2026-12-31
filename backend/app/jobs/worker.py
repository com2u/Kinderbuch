"""Render- und KI-Worker (arq). Start: ``arq app.jobs.worker.WorkerSettings``.

In WP-01 gibt es nur den Job ``ping`` und eine Prüfung der Werkzeuge (Chromium, resvg, FFmpeg).
Export- und KI-Jobs folgen in den jeweiligen Arbeitspaketen.
"""

import logging
import shutil
from typing import ClassVar

from arq.connections import RedisSettings

from ..config import get_settings
from ..logging_setup import setup_logging
from .pdf import pdf_erzeugen

log = logging.getLogger(__name__)

QUEUE_NAME = "rpf:jobs"
# arq schreibt diesen Schlüssel regelmäßig; der Healthcheck der API liest ihn
HEALTH_KEY = f"{QUEUE_NAME}:health-check"
TOOLS = ("chromium", "resvg", "ffmpeg")


def available_tools() -> dict[str, bool]:
    return {tool: shutil.which(tool) is not None for tool in TOOLS}


async def ping(ctx: dict) -> str:
    return "pong"


async def startup(ctx: dict) -> None:
    setup_logging(get_settings().log_level)
    log.info("Worker gestartet", extra={"werkzeuge": available_tools()})


class WorkerSettings:
    functions: ClassVar = [ping, pdf_erzeugen]
    on_startup = startup
    queue_name = QUEUE_NAME
    health_check_key = HEALTH_KEY
    health_check_interval = 10
    redis_settings = RedisSettings.from_dsn(get_settings().redis_url)
