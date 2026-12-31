from app.config import Settings


def test_ki_standard_ist_openrouter_ohne_lokales_modell(monkeypatch):
    monkeypatch.delenv("AI_CLOUD_BASE_URL", raising=False)
    monkeypatch.delenv("AI_LOCAL_ENABLED", raising=False)
    s = Settings(_env_file=None)
    assert s.ai_cloud_base_url == "https://openrouter.ai/api/v1"
    assert s.ai_local_enabled is False


def test_schluessel_erscheint_nicht_in_ausgaben(monkeypatch):
    monkeypatch.setenv("AI_CLOUD_API_KEY", "nur-ein-testwert")
    s = Settings(_env_file=None)
    assert s.ai_cloud_api_key is not None
    assert s.ai_cloud_api_key.get_secret_value() == "nur-ein-testwert"
    assert "nur-ein-testwert" not in repr(s)
    assert "nur-ein-testwert" not in s.model_dump_json()
