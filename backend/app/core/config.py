import os
from pathlib import Path
from pydantic_settings import BaseSettings, SettingsConfigDict

BASE_DIR = Path(__file__).resolve().parent.parent.parent


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    postgres_server: str = "localhost"
    postgres_user: str = "arms_user"
    postgres_password: str = "arms_password"
    postgres_db: str = "arms_db"
    postgres_port: int = 5432
    database_url_override: str | None = None
    redis_url: str = "redis://localhost:6379/0"
    secret_key: str = "test-secret-key"
    algorithm: str = "HS256"
    access_token_expire_minutes: int = 30
    celery_broker_url: str = "redis://localhost:6379/0"
    celery_result_backend: str = "redis://localhost:6379/0"
    storage_bucket: str = "arms-temp-vault"
    log_level: str = "INFO"
    upload_dir: str = str((BASE_DIR / "uploads").resolve())

    @property
    def database_url(self) -> str:
        if self.database_url_override:
            return self.database_url_override

        env_database_url = os.getenv("DATABASE_URL")
        if env_database_url:
            return env_database_url

        return f"sqlite+aiosqlite:///{(BASE_DIR / 'arms.db').resolve()}"


settings = Settings()
