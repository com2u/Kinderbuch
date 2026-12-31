from app import __version__
from app.routers import health as health_module


def test_health_ok_wenn_alles_erreichbar(client, monkeypatch):
    async def redis_ok():
        return "ok", "ok"

    monkeypatch.setattr(health_module, "check_redis_and_worker", redis_ok)
    res = client.get("/api/health")
    assert res.status_code == 200
    assert res.json() == {"status": "ok", "version": __version__, "db": "ok", "redis": "ok", "worker": "ok"}


def test_health_eingeschraenkt_ohne_redis(client):
    # Redis-Adresse aus conftest ist nicht erreichbar → echte Prüfung schlägt fehl, API antwortet trotzdem
    res = client.get("/api/health")
    assert res.status_code == 200
    body = res.json()
    assert body["db"] == "ok"
    assert body["redis"] == "fehler"
    assert body["worker"] == "fehler"
    assert body["status"] == "eingeschraenkt"


def test_health_meldet_db_fehler(client, monkeypatch):
    def kaputt():
        raise OSError("keine Verbindung")

    async def redis_ok():
        return "ok", "ok"

    monkeypatch.setattr(health_module, "ping_db", kaputt)
    monkeypatch.setattr(health_module, "check_redis_and_worker", redis_ok)
    body = client.get("/api/health").json()
    assert body["db"] == "fehler"
    assert body["status"] == "eingeschraenkt"
