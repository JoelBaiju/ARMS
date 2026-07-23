import pytest
from fastapi.testclient import TestClient
from app.core.application import app

client = TestClient(app)


def test_health():
    response = client.get("/api/v1/health")
    assert response.status_code == 200
    assert response.json() == {"status": "ok"}


def test_login_missing_fields():
    response = client.post("/api/v1/auth/login", json={})
    assert response.status_code == 422
