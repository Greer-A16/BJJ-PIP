import bcrypt

def test_create_account_success(client, monkeypatch):
    
    from blueprints.auth.auth import users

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

    response = client.post(
        "/api/v1.0/create_account",
        data={
            "email": "test@test.com",
            "username": "testuser",
            "password_hash": "Password123",
            "first_name": "John",
            "last_name": "Smith",
            "dob": "1990-01-01",
            "belt_rank": "White",
            "stripe_no": "0"
        }
    )

    assert response.status_code == 201