import asyncio
from fastapi.testclient import TestClient
from app.core.application import create_app
from app.database import get_db
from app.database.base_class import Base
from app.core.config import settings
from sqlalchemy.ext.asyncio import create_async_engine, async_sessionmaker

async def main():
    engine = create_async_engine(settings.database_url, echo=False, future=True)
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.drop_all)
        await conn.run_sync(Base.metadata.create_all)

    session_factory = async_sessionmaker(engine, expire_on_commit=False)
    app = create_app()

    async def override_get_db():
        async with session_factory() as session:
            yield session

    app.dependency_overrides[get_db] = override_get_db
    try:
        client = TestClient(app)
        create = client.post("/api/v1/returns", json={"customer_id": "cust-test"})
        print("create_status=", create.status_code, create.text)
        return_id = create.json()["id"]
        upload = client.post(
            f"/api/v1/inspections/returns/{return_id}/upload",
            files={"images": ("test.jpg", b"fake-bytes", "image/jpeg")},
            data={"inspector_id": "tester"},
        )
        print("upload_status=", upload.status_code, upload.text[:1000])
    finally:
        app.dependency_overrides.clear()
        async with engine.begin() as conn:
            await conn.run_sync(Base.metadata.drop_all)
        await engine.dispose()

asyncio.run(main())
