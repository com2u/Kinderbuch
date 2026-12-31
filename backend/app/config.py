"""Einstellungen aus Umgebungsvariablen (Vorlage: /.env.example)."""

from functools import lru_cache
from pathlib import Path

from pydantic import SecretStr
from pydantic_settings import BaseSettings, SettingsConfigDict

ROOT = Path(__file__).resolve().parents[2]


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=ROOT / ".env", extra="ignore")

    app_env: str = "dev"
    log_level: str = "INFO"

    # PostgreSQL im Betrieb; in der Entwicklung darf es SQLite sein (z. B. sqlite:///./storage/dev.db)
    database_url: str = "postgresql+psycopg://rpf:rpf@db:5432/rpf"
    redis_url: str = "redis://redis:6379/0"

    data_dir: Path = ROOT / "data"
    storage_dir: Path = ROOT / "storage"
    # Adresse des Frontends, wie der Worker sie erreicht (Druckseite für den PDF-Export, WP-13)
    export_frontend_url: str = "http://frontend:5173"

    # KI-Gateway (OpenAI-kompatibel) – wird ab WP-09 genutzt.
    # Derzeit gibt es nur OpenRouter als Anbieter (docs/03 Nr. 48); den Schlüssel nur in .env eintragen.
    ai_cloud_base_url: str = "https://openrouter.ai/api/v1"
    ai_cloud_api_key: SecretStr | None = None
    # Lokales Modell (Ollama, Profil "ki") – vorbereitet, aber vorerst aus
    ai_local_enabled: bool = False
    ai_local_base_url: str = "http://ollama:11434/v1"
    ai_local_model: str = "qwen4"
    # Modell je Aufgabe als „anbieter:modell“ (cloud = OpenRouter, lokal = Ollama); docs/03 Nr. 86/87, WP-09
    ai_aufgabe_svg: str = "cloud:anthropic/claude-opus-5.6"
    ai_aufgabe_operationen: str = "cloud:anthropic/claude-sonnet-5.6"
    ai_aufgabe_text: str = "cloud:anthropic/claude-sonnet-5.6"
    ai_aufgabe_vision: str = "cloud:anthropic/claude-sonnet-5.6"
    ai_aufgabe_figur: str = "cloud:anthropic/claude-opus-5.6"
    # Kosten je Tag in Euro bzw. Dollar des Anbieters; 0 = kein Limit (docs/03 Nr. 85)
    ai_tageslimit: float = 0.0
    ai_timeout: float = 240.0  # Zeichnungen mit großen Modellen brauchen oft über eine Minute
    # Avatar aus Foto über Cloud-KI nur als Testschalter (docs/03 Nr. 89)
    ai_foto_cloud_test: bool = False

    # Anmeldung (WP-24, docs/03 Nr. 146): „dev“ = Rollen-Umschalter (Header X-Rolle), „header“ = Authelia über den
    # Nginx Proxy Manager reicht die Identität in Headern durch (Trusted Header SSO)
    # Erlaubte Herkunft(en) der Webseite, durch Komma getrennt (z. B. https://app.example.com); leer = kein CORS
    cors_origins: str = ""
    auth_modus: str = "dev"
    # Gemeinsames Geheimnis, das der Proxy als Header X-Proxy-Secret mitschickt; nur dann gelten die Remote-* Header
    auth_proxy_secret: SecretStr | None = None
    auth_header_user: str = "Remote-User"
    auth_header_gruppen: str = "Remote-Groups"
    auth_header_name: str = "Remote-Name"
    auth_header_email: str = "Remote-Email"
    # Authelia-Gruppen → Rolle (Admin gilt immer; sonst zählt nach dem ersten Login die Rolle in der App)
    auth_gruppe_admin: str = "rpf-admin"
    auth_gruppe_eltern: str = "rpf-eltern"
    auth_gruppe_benutzer: str = "rpf-benutzer"
    auth_standard_rolle: str = "eltern"
    # Adresse, unter der Authelia Passwort und Zwei-Faktor verwaltet (Link in „Mein Konto“)
    auth_konto_url: str = ""
    # Startguthaben neuer Konten: 25 freie KI-Aufträge (docs/03 Nr. 144)
    credits_start: int = 25

    # Zeitlimit für Abhängigkeits-Prüfungen im Healthcheck (Sekunden)
    health_timeout: float = 2.0


@lru_cache
def get_settings() -> Settings:
    return Settings()
