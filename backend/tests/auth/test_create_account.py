import bcrypt

def valid_user_data():
    return {
        "email": "test@test.com",
        "username": "testuser",
        "password_hash": "Password123",
        "first_name": "John",
        "last_name": "Smith",
        "dob": "1990-01-01",
        "belt_rank": "White",
        "stripe_no": "0"
    }

def test_create_account_success(client, monkeypatch):
    data = valid_user_data()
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
        data=data
    )

    assert response.status_code == 201

def test_create_account_missing_fields(client):

    response = client.post(
        "/api/v1.0/create_account",
        data={
            "email": "test@test.com"
        }
    )

    assert response.status_code == 400
    assert response.json["error"] == "Missing required fields"

def test_duplicate_email(client, mock_existing_email ):

    data = valid_user_data()

    response = client.post(
        "/api/v1.0/create_account",
        data=data
    )

    assert response.status_code == 409

def test_create_account_empty_fields(client, mock_users):
    data = valid_user_data()
    data["email"] = ""
    response = client.post(
        "/api/v1.0/create_account",
        data=data
    )

    assert response.status_code == 400
    assert response.json["error"] == "Fields cannot be empty"

def test_create_account_invalid_email(client, mock_users):
    data = valid_user_data()
    data["email"] = "test"
    response = client.post(
        "/api/v1.0/create_account",
        data=data
    )

    assert response.status_code == 400
    assert response.json["error"] == "Invalid email address"

def test_create_account_short_username(client, mock_users):
    data = valid_user_data()
    data["username"] = "tes"
    response = client.post(
        "/api/v1.0/create_account",
        data=data
    )

    assert response.status_code == 400
    assert response.json["error"] == "Username too short"

def test_create_account_long_username(client, mock_users):
    data = valid_user_data()
    data["username"] = "testestestestestestestestestest"
    response = client.post(
        "/api/v1.0/create_account",
        data=data
    )

    assert response.status_code == 400
    assert response.json["error"] == "Username too long"

def test_create_account_short_password(client, mock_users):
    data = valid_user_data()
    data["password_hash"] = "test"
    response = client.post(
        "/api/v1.0/create_account",
        data=data
    )

    assert response.status_code == 400
    assert response.json["error"] == "Password must be at least 8 characters"

def test_create_account_invalid_belt(client, mock_users):
    data = valid_user_data()
    data["belt_rank"] = "test"
    response = client.post(
        "/api/v1.0/create_account",
        data=data
    )

    assert response.status_code == 400
    assert response.json["error"] == "Invalid belt rank"

def test_create_account_invalid_stripes(client, mock_users):
    data = valid_user_data()
    data["stripe_no"] = 7
    response = client.post(
        "/api/v1.0/create_account",
        data=data
    )

    assert response.status_code == 400
    assert response.json["error"] == "Invalid stripe number"

def test_create_account_future_dob(client, mock_users):
    data = valid_user_data()
    data["dob"] = "2100-03-30"
    response = client.post(
        "/api/v1.0/create_account",
        data=data
    )

    assert response.status_code == 400
    assert response.json["error"] == "Date of birth cannot be in the future"

def test_create_account_too_young_dob(client, mock_users):
    data = valid_user_data()
    data["dob"] = "2026-03-30"
    response = client.post(
        "/api/v1.0/create_account",
        data=data
    )

    assert response.status_code == 400
    assert response.json["error"] == "User must be at least 13 years old"