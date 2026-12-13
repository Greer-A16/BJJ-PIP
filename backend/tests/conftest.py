import sys
from pathlib import Path

sys.path.append(str(Path(__file__).resolve().parent.parent))

from app import app
import pytest

@pytest.fixture
def client():
    app.config["TESTING"] = True

    with app.test_client() as client:
        yield client

@pytest.fixture
def mock_users(monkeypatch):

    class MockUsers:

        def find_one(self, query):
            return None

        def insert_one(self, user):

            class Result:
                inserted_id = user["_id"]

            return Result()

    monkeypatch.setattr(
        "blueprints.auth.auth.users",
        MockUsers()
    )

    return MockUsers()

@pytest.fixture
def mock_existing_email(monkeypatch):

    class MockUsers:

        def find_one(self, query):

            if "email" in query:
                return {"email": query["email"]}

            return None

    monkeypatch.setattr(
        "blueprints.auth.auth.users",
        MockUsers()
    )