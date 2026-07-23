import importlib
from sqlalchemy.ext.asyncio import AsyncSession, create_async_engine, async_sessionmaker
from app.core.config import settings
from app.database.base_class import Base

engine = create_async_engine(settings.database_url, echo=False, future=True)
AsyncSessionLocal = async_sessionmaker(engine, expire_on_commit=False, class_=AsyncSession)

for module_name in [
    "app.modules.ai.models.ai_result",
    "app.modules.audit.models.audit_log",
    "app.modules.authentication.models.auth_association",
    "app.modules.authentication.models.user",
    "app.modules.inspection.models.inspection",
    "app.modules.inspection.models.inspection_media",
    "app.modules.inventory.models.inventory",
    "app.modules.notifications.models.notification",
    "app.modules.recovery.models.recovery",
    "app.modules.reports.models.report",
    "app.modules.returns.models.return_image",
    "app.modules.returns.models.return_model",
    "app.modules.warehouse.models.warehouse",
]:
    importlib.import_module(module_name)


async def initialize_database() -> None:
    async with engine.begin() as connection:
        await connection.run_sync(Base.metadata.create_all)


async def get_db():
    async with AsyncSessionLocal() as session:
        yield session
