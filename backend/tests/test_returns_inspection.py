import uuid
import pytest
from fastapi import status
from fastapi.testclient import TestClient
from sqlalchemy.ext.asyncio import AsyncSession, create_async_engine, async_sessionmaker
from app.core.application import create_app
from app.database.base_class import Base
from app.database import get_db
from app.core.config import settings
from app.core.application import create_app

SQLALCHEMY_DATABASE_URL = settings.database_url



@pytest.fixture(scope="session")
def anyio_backend():
    return "asyncio"


@pytest.fixture(scope="session", autouse=True)
async def prepare_database():
    engine = create_async_engine(SQLALCHEMY_DATABASE_URL, echo=False, future=True)

    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    yield
    await engine.dispose()


@pytest.fixture()
async def db_session(prepare_database):
    engine = create_async_engine(SQLALCHEMY_DATABASE_URL, echo=False, future=True)
    session = async_sessionmaker(engine, expire_on_commit=False, class_=AsyncSession)()
    try:
        yield session
    finally:
        await session.close()
    await engine.dispose()


@pytest.fixture()
def client(db_session):
    print('BEGIN client_fixture')
    async def override_get_db():
        print('  client_override_yield')
        yield db_session
        print('  client_override_done')

    application = create_app()
    application.dependency_overrides[get_db] = override_get_db
    print('BEGIN TestClient')
    c = TestClient(application)
    print('END TestClient')
    yield c
    print('BEGIN client_fixture_cleanup')
    application.dependency_overrides.clear()
    print('END client_fixture_cleanup')
    print('END client_fixture')


class TestReturns:
    def test_create_return(self, client: TestClient):
        payload = {
            "customer_id": "customer-123",
            "order_id": "order-456",
            "value_estimate": 49.99,
        }
        response = client.post("/api/v1/returns", json=payload)
        assert response.status_code == status.HTTP_201_CREATED
        data = response.json()
        assert data["customer_id"] == "customer-123"
        assert data["status"] == "received"
        assert "id" in data
        assert "return_reference" in data

    def test_list_returns(self, client: TestClient):
        client.post("/api/v1/returns", json={"customer_id": "cust-list-1"})
        client.post("/api/v1/returns", json={"customer_id": "cust-list-2"})

        response = client.get("/api/v1/returns")
        assert response.status_code == status.HTTP_200_OK
        data = response.json()
        assert isinstance(data, list)
        assert len(data) >= 2

    def test_get_return(self, client: TestClient):
        create_resp = client.post("/api/v1/returns", json={"customer_id": "cust-get"})
        assert create_resp.status_code == status.HTTP_201_CREATED
        return_id = create_resp.json()["id"]

        response = client.get(f"/api/v1/returns/{return_id}")
        assert response.status_code == status.HTTP_200_OK
        assert response.json()["id"] == return_id

    def test_get_missing_return_returns_404(self, client: TestClient):
        fake_id = str(uuid.uuid4())
        response = client.get(f"/api/v1/returns/{fake_id}")
        assert response.status_code == status.HTTP_404_NOT_FOUND
        body = response.json()
        assert body["code"] == "NOT_FOUND"


class TestInspection:
    def test_create_inspection(self, client: TestClient):
        create_resp = client.post("/api/v1/returns", json={"customer_id": "cust-inspect"})
        assert create_resp.status_code == status.HTTP_201_CREATED
        return_id = create_resp.json()["id"]

        payload = {
            "inspector_id": "inspector-1",
            "condition": "good",
            "damage_summary": "minor scuff",
            "action_required": "restock",
            "confidence": 0.95,
            "reviewed_by": "operator-1",
            "review_notes": "looks ok",
        }
        response = client.post(f"/api/v1/inspections/returns/{return_id}", json=payload)
        assert response.status_code == status.HTTP_201_CREATED
        data = response.json()
        assert data["return_id"] == return_id
        assert data["condition"] == "good"
        assert data["reviewed_by"] == "operator-1"

    def test_get_inspection(self, client: TestClient):
        create_resp = client.post("/api/v1/returns", json={"customer_id": "cust-get-inspection"})
        assert create_resp.status_code == status.HTTP_201_CREATED
        return_id = create_resp.json()["id"]

        payload = {
            "inspector_id": "inspector-2",
            "condition": "damaged",
            "action_required": "repair",
        }
        inspection_resp = client.post(f"/api/v1/inspections/returns/{return_id}", json=payload)
        assert inspection_resp.status_code == status.HTTP_201_CREATED
        inspection_id = inspection_resp.json()["id"]

        response = client.get(f"/api/v1/inspections/{inspection_id}")
        assert response.status_code == status.HTTP_200_OK
        assert response.json()["condition"] == "damaged"

    def test_get_missing_inspection_returns_404(self, client: TestClient):
        fake_id = str(uuid.uuid4())
        response = client.get(f"/api/v1/inspections/{fake_id}")
        assert response.status_code == status.HTTP_404_NOT_FOUND
        body = response.json()
        assert body["code"] == "NOT_FOUND"
