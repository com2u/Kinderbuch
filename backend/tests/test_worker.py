import asyncio

from app.jobs import worker


def test_ping_job():
    assert asyncio.run(worker.ping({})) == "pong"


def test_worker_settings():
    assert worker.ping in worker.WorkerSettings.functions
    assert worker.WorkerSettings.health_check_key == worker.HEALTH_KEY
    assert set(worker.available_tools()) == {"chromium", "resvg", "ffmpeg"}
