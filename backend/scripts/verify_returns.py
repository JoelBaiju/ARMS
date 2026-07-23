from __future__ import annotations

import sys
from uuid import UUID
from fastapi.testclient import TestClient
from app.core.application import create_app
from app.database import get_db
from app.database.base_class import Base
from app.core.config import settings
from sqlalchemy.ext.asyncio import AsyncSession, create_async_engine, async_sessionmaker

SQLALCHEMY_DATABASE_URL = settings.database_url
engine = create_async_engine(SQLALCHEMY_DATABASE_URL, echo=False, future=True)
TestingSessionLocal = async_sessionmaker(engine, expire_on_commit=False, class_=AsyncSession)

async def main():
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.drop_all, checkfirst=True)
        await conn.run_sync(Base.metadata.create_all)

    async def override_get_db():
        db = TestingSessionLocal()
        try:
            yield db
        finally:
            await db.close()

    app = create_app()
    app.dependency_overrides[get_db] = override_get_db
    client = TestClient(app)
    try:
        create_resp = client.post("/api/v1/returns", json={"customer_id": "cust-get"})
        print("CREATE_STATUS", create_resp.status_code)
        print("CREATE_BODY", create_resp.text[:500])
        if create_resp.status_code != 201:
            return
        return_id = create_resp.json()["id"]

        get_resp = client.get(f"/api/v1/returns/{return_id}")
        print("GET_STATUS", get_resp.status_code)
        print("GET_BODY", get_resp.text[:500])
    finally:
        app.dependency_overrides.clear()
        async with engine.begin() as conn:
            await conn.run_sync(Base.metadata.drop_all, checkfirst=True)

if __name__ == "__main__":
    import asyncio
    asyncio.run(main())
