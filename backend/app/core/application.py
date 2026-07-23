from contextlib import asynccontextmanager
from logging.config import dictConfig
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.middleware.gzip import GZipMiddleware
from app.core.config import settings
from app.api.v1.router import api_router
from app.core.handlers import register_exception_handlers
from app.core.logging import logger
from app.database import initialize_database


@asynccontextmanager
async def lifespan(app: FastAPI):
    await initialize_database()
    logger.info("Database initialized")
    yield


def create_app() -> FastAPI:
    dictConfig({
        "version": 1,
        "disable_existing_loggers": False,
        "formatters": {"default": {"format": "%(asctime)s | %(levelname)s | %(name)s | %(message)s"}},
        "handlers": {"console": {"class": "logging.StreamHandler", "formatter": "default"}},
        "root": {"handlers": ["console"], "level": settings.log_level},
    })

    application = FastAPI(title="ARMS Backend", version="0.1.0", lifespan=lifespan)
    application.add_middleware(GZipMiddleware)
    application.add_middleware(
        CORSMiddleware,
        allow_origins=["*"],
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )
    register_exception_handlers(application)
    application.include_router(api_router, prefix="/api/v1")
    return application


app = create_app()
