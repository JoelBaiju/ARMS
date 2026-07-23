"""Direct endpoint verification without pytest."""
from app.core.application import create_app
from fastapi.testclient import TestClient
from app.database import get_db
from app.database.base_class import Base
from app.core.config import settings
from sqlalchemy.ext.asyncio import create_async_engine, async_sessionmaker
import asyncio

async def main():
    engine = create_async_engine(settings.database_url, echo=False, future=True)
    async with engine.begin() as conn:
        print('drop_all start')
        await conn.run_sync(Base.metadata.drop_all, checkfirst=True)
        print('drop_all done')
        print('create_all start')
        await conn.run_sync(Base.metadata.create_all)
        print('create_all done')

    session_factory = async_sessionmaker(engine, expire_on_commit=False)
    app = create_app()

    async def override_get_db():
        async with session_factory() as session:
            yield session

    app.dependency_overrides[get_db] = override_get_db
    client = TestClient(app)

    try:
        print('create return')
        create_resp = client.post("/api/v1/returns", json={"customer_id": "direct-test"})
        print('create_return_status=', create_resp.status_code)
        if create_resp.status_code != 201:
            print('create_return_body=', create_resp.text)
        return_id = create_resp.json()["id"]
        print('return_id=', return_id)

        # Fresh readback request
        read_resp = client.get(f"/api/v1/returns/{return_id}")
        print('read_status=', read_resp.status_code)

        # Upload request
        print('upload start')
        upload_resp = client.post(
            f"/api/v1/inspections/returns/{return_id}/upload",
            files={"images": ("test.jpg", b"fake-image-bytes", "image/jpeg")},
            data={"inspector_id": "tester-1"},
        )
        print('upload_status=', upload_resp.status_code)
        if upload_resp.status_code != 201:
            print('upload_body=', upload_resp.text)
        else:
            body = upload_resp.json()
            print('inspection_id=', body.get("inspection_id"))
            print('images_count=', len(body.get("images", [])))
    finally:
        app.dependency_overrides.clear()
        async with engine.begin() as conn:
            await conn.run_sync(Base.metadata.drop_all)
        await engine.dispose()

asyncio.run(main())
