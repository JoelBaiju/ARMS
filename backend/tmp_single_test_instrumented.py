"""Single-test instrumented runner for test_create_return."""
import asyncio
import uuid
from app.core.application import create_app
from fastapi.testclient import TestClient
from app.database import get_db
from app.database.base_class import Base
from app.core.config import settings
from sqlalchemy.ext.asyncio import create_async_engine, async_sessionmaker
import traceback

SQLALCHEMY_DATABASE_URL = settings.database_url

engine = None
session = None
app = None

async def prepare_db():
    print('BEGIN create_all')
    try:
        eng = create_async_engine(SQLALCHEMY_DATABASE_URL, echo=False, future=True)
        async with eng.begin() as conn:
            await conn.run_sync(Base.metadata.drop_all, checkfirst=False)
            await conn.run_sync(Base.metadata.create_all)
        print('END create_all')
        return eng
    except Exception as e:
        print('END create_all ERROR:', e)
        traceback.print_exc()
        raise

async def make_client(eng):
    global session, app
    print('BEGIN request')
    try:
        local_factory = async_sessionmaker(eng, expire_on_commit=False)
        session = local_factory()
        app = create_app()

        async def override_get_db():
            print('  db_override_yield')
            yield session
            print('  db_override_done')

        app.dependency_overrides[get_db] = override_get_db
        client = TestClient(app)
        return client
    except Exception as e:
        print('END request ERROR:', e)
        traceback.print_exc()
        raise

async def cleanup(eng):
    global session, app
    print('BEGIN rollback')
    try:
        if session is not None:
            await session.rollback()
    except Exception as e:
        print('END rollback ERROR:', e)
        traceback.print_exc()
    else:
        print('END rollback')

    print('BEGIN drop_all')
    try:
        if eng is not None:
            async with eng.begin() as conn:
                await conn.run_sync(Base.metadata.drop_all, checkfirst=False)
    except Exception as e:
        print('END drop_all ERROR:', e)
        traceback.print_exc()
    else:
        print('END drop_all')

    print('BEGIN dispose')
    try:
        if engine is not None:
            await engine.dispose()
    except Exception as e:
        print('END dispose ERROR:', e)
        traceback.print_exc()
    else:
        print('END dispose')

async def main():
    global engine
    engine = await prepare_db()
    client = None
    try:
        client = await make_client(engine)

        payload = {
            "customer_id": "customer-123",
            "order_id": "order-456",
            "value_estimate": 49.99,
        }
        response = client.post("/api/v1/returns", json=payload)
        print('request_status=', response.status_code)
        print('request_body=', response.text[:200])

        print('BEGIN commit')
        await session.commit()
        print('END commit')

    except Exception as e:
        print('request ERROR:', e)
        traceback.print_exc()
    finally:
        if client is not None and app is not None:
            app.dependency_overrides.clear()
        await cleanup(engine)

asyncio.run(main())
