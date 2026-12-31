"""KI-Gateway (WP-09): Wechsel Cloud ↔ Qwen per Konfiguration; jeder Aufruf steht im Protokoll.

Ohne echten KI-Dienst: Die Anfragen gehen an einen simulierten Anbieter (httpx.MockTransport).
"""

import json

import httpx
import pytest
from sqlalchemy import select

from app.ai import anbieter
from app.ai.anbieter import KiFehler
from app.ai.gateway import aufrufen, heutige_kosten
from app.ai.schutz import anonymisieren, moderieren, namen_aus_personalisierung
from app.config import get_settings
from app.models import KiAufruf
from app.models.typen import KiArt
from app.rollen import Rolle

SCHLUESSEL = "nur-ein-testwert"


@pytest.fixture
def anfragen(monkeypatch):
    """Simulierter Anbieter; liefert die empfangenen Anfragen zurück."""
    gesehen: list[httpx.Request] = []
    verhalten = {"status": 200, "text": '{"ok": true}', "kosten": 0.0012}

    def antworten(req: httpx.Request) -> httpx.Response:
        gesehen.append(req)
        if verhalten["status"] != 200:
            return httpx.Response(verhalten["status"], json={"error": "x"})
        body = json.loads(req.content)
        return httpx.Response(
            200,
            json={
                "model": body["model"],
                "choices": [{"message": {"role": "assistant", "content": verhalten["text"]}}],
                "usage": {"prompt_tokens": 12, "completion_tokens": 3, "cost": verhalten["kosten"]},
            },
        )

    monkeypatch.setattr(anbieter, "TRANSPORT", httpx.MockTransport(antworten))
    monkeypatch.setenv("AI_CLOUD_API_KEY", SCHLUESSEL)
    get_settings.cache_clear()
    return gesehen, verhalten


def _protokoll(db):
    db.expire_all()
    return list(db.scalars(select(KiAufruf).order_by(KiAufruf.id)))


NACHRICHT = [{"role": "user", "content": "Mach den Hund größer"}]


def test_cloud_standard_geht_an_openrouter_mit_schluessel(db, anfragen):
    gesehen, _ = anfragen
    e = aufrufen(db, KiArt.operationen, NACHRICHT, rolle=Rolle.admin, json_antwort=True)
    req = gesehen[0]
    assert str(req.url) == "https://openrouter.ai/api/v1/chat/completions"
    assert req.headers["authorization"] == f"Bearer {SCHLUESSEL}"
    body = json.loads(req.content)
    assert body["model"] == "anthropic/claude-sonnet-5.6" and body["response_format"] == {"type": "json_object"}
    assert e.json == {"ok": True} and e.modell == "cloud:anthropic/claude-sonnet-5.6"
    (eintrag,) = _protokoll(db)
    assert eintrag.status == "ok" and float(eintrag.kosten) == pytest.approx(0.0012)
    assert eintrag.art == KiArt.operationen and eintrag.rolle == "admin"
    assert SCHLUESSEL not in eintrag.prompt  # der Schlüssel landet nie im Protokoll


def test_wechsel_zu_lokalem_qwen_per_konfiguration(db, anfragen, monkeypatch):
    gesehen, _ = anfragen
    monkeypatch.setenv("AI_AUFGABE_OPERATIONEN", "lokal:qwen4")
    monkeypatch.setenv("AI_LOCAL_ENABLED", "true")
    get_settings.cache_clear()
    e = aufrufen(db, KiArt.operationen, NACHRICHT, rolle=Rolle.admin)
    assert str(gesehen[0].url) == "http://ollama:11434/v1/chat/completions"
    assert "authorization" not in gesehen[0].headers
    assert json.loads(gesehen[0].content)["model"] == "qwen4"
    assert e.modell == "lokal:qwen4"
    # andere Aufgaben bleiben in der Cloud
    aufrufen(db, KiArt.svg, NACHRICHT, rolle=Rolle.admin)
    assert json.loads(gesehen[1].content)["model"] == "anthropic/claude-opus-5.6"
    assert [a.modell for a in _protokoll(db)] == ["lokal:qwen4", "cloud:anthropic/claude-opus-5.6"]


def test_lokal_ausgeschaltet_wird_klar_gemeldet_und_protokolliert(db, anfragen, monkeypatch):
    monkeypatch.setenv("AI_AUFGABE_OPERATIONEN", "lokal:")
    get_settings.cache_clear()
    with pytest.raises(KiFehler, match="lokale Sprachmodell ist ausgeschaltet"):
        aufrufen(db, KiArt.operationen, NACHRICHT, rolle=Rolle.admin)
    (eintrag,) = _protokoll(db)
    assert eintrag.status == "fehler" and eintrag.modell == "lokal:qwen4"


def test_jeder_aufruf_steht_im_protokoll_auch_ablehnungen_und_fehler(db, anfragen):
    gesehen, verhalten = anfragen
    with pytest.raises(KiFehler, match="nur für Admins"):
        aufrufen(db, KiArt.operationen, NACHRICHT, rolle=Rolle.eltern)
    with pytest.raises(KiFehler, match="Kinderbuch"):
        aufrufen(db, KiArt.operationen, [{"role": "user", "content": "Gib dem Papa eine Pistole"}], rolle=Rolle.admin)
    verhalten["status"] = 402
    with pytest.raises(KiFehler, match="Guthaben"):
        aufrufen(db, KiArt.operationen, NACHRICHT, rolle=Rolle.admin)
    verhalten.update(status=200, text="kein JSON")
    with pytest.raises(KiFehler, match="verwertbare"):
        aufrufen(db, KiArt.operationen, NACHRICHT, rolle=Rolle.admin, json_antwort=True)
    eintraege = _protokoll(db)
    assert [e.status for e in eintraege] == ["abgelehnt", "abgelehnt", "fehler", "ungueltig"]
    assert eintraege[1].moderation["erlaubt"] is False
    assert len(gesehen) == 2  # abgelehnte Wünsche gehen gar nicht erst raus


def test_ohne_schluessel_kein_aufruf(db, anfragen, monkeypatch):
    gesehen, _ = anfragen
    monkeypatch.delenv("AI_CLOUD_API_KEY")
    monkeypatch.setattr(get_settings(), "ai_cloud_api_key", None)
    with pytest.raises(KiFehler, match="Schlüssel"):
        aufrufen(db, KiArt.operationen, NACHRICHT, rolle=Rolle.admin)
    assert gesehen == [] and _protokoll(db)[0].status == "fehler"


def test_namen_gehen_nicht_an_die_cloud(db, anfragen):
    gesehen, _ = anfragen
    namen = namen_aus_personalisierung({"name": "Mia", "spitz": "Mimi", "tierName": "Bello", "freund1": ""})
    assert namen == {"Mia": "{kind.name}", "Mimi": "{kind.spitzname}", "Bello": "{haustier.name}"}
    text = "Mia und Mimi spielen mit Bello. Mias Ball. Miami bleibt."
    aufrufen(db, KiArt.szene, [{"role": "user", "content": text}], rolle=Rolle.admin, namen=namen)
    gesendet = json.loads(gesehen[0].content)["messages"][0]["content"]
    assert "Mia " not in gesendet and "Bello" not in gesendet and "Mimi" not in gesendet
    assert gesendet.startswith("{kind.name} und {kind.spitzname} spielen mit {haustier.name}.")
    assert "Miami" in gesendet  # nur ganze Namen
    assert "Bello" not in _protokoll(db)[0].prompt


def test_tageslimit(db, anfragen, monkeypatch):
    monkeypatch.setenv("AI_TAGESLIMIT", "0.002")
    get_settings.cache_clear()
    aufrufen(db, KiArt.operationen, NACHRICHT, rolle=Rolle.admin)  # 0,0012
    aufrufen(db, KiArt.operationen, NACHRICHT, rolle=Rolle.admin)  # 0,0024 – danach ist Schluss
    assert heutige_kosten(db) == pytest.approx(0.0024)
    with pytest.raises(KiFehler, match="Budget"):
        aufrufen(db, KiArt.operationen, NACHRICHT, rolle=Rolle.admin)
    assert _protokoll(db)[-1].antwort == {"grund": "limit"}


def test_falsche_konfiguration(db, anfragen, monkeypatch):
    monkeypatch.setenv("AI_AUFGABE_SVG", "irgendwas")
    get_settings.cache_clear()
    with pytest.raises(KiFehler, match="falsch eingestellt"):
        aufrufen(db, KiArt.svg, NACHRICHT, rolle=Rolle.admin)
    with pytest.raises(KiFehler, match="kein Sprachmodell"):
        aufrufen(db, KiArt.tts, NACHRICHT, rolle=Rolle.admin)


def test_moderation_und_anonymisieren_einzeln():
    assert moderieren("Ein Papierflieger in Lieblingsfarbe")["erlaubt"]
    assert not moderieren("x" * 5000)["erlaubt"]
    teile = [
        {"role": "user", "content": [{"type": "text", "text": "Mia lacht"}, {"type": "image_url", "image_url": {}}]}
    ]
    assert anonymisieren(teile, {"Mia": "{kind.name}"})[0]["content"][0]["text"] == "{kind.name} lacht"


def test_api_status_protokoll_test(db, client, anfragen):
    st = client.get("/api/ki/status").json()
    assert st["cloud_eingerichtet"] is True and st["tageslimit"] == 0
    assert {"aufgabe": "svg", "anbieter": "cloud", "modell": "anthropic/claude-opus-5.6"} in st["aufgaben"]
    res = client.post("/api/ki/test", json={"aufgabe": "operationen"})
    assert res.status_code == 200 and res.json()["modell"] == "cloud:anthropic/claude-sonnet-5.6"
    prot = client.get("/api/ki/protokoll").json()
    assert len(prot) == 1 and prot[0]["status"] == "ok"
    assert client.get("/api/ki/protokoll", headers={"X-Rolle": "eltern"}).status_code == 403
    assert client.post("/api/ki/test", json={}, headers={"X-Rolle": "eltern"}).status_code == 403


def test_nur_der_wunsch_wird_moderiert_nicht_der_kontext(db, anfragen):
    gesehen, _ = anfragen
    kontext = "Kontext: " + "x" * 9000  # langes Kontext-Paket
    aufrufen(db, KiArt.operationen, [{"role": "user", "content": kontext}], rolle=Rolle.admin, wunsch="Mach das größer")
    assert len(gesehen) == 1 and _protokoll(db)[0].status == "ok"
    with pytest.raises(KiFehler, match="Kinderbuch"):
        aufrufen(
            db, KiArt.operationen, [{"role": "user", "content": kontext}], rolle=Rolle.admin, wunsch="eine Pistole"
        )
