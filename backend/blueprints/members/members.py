import uuid
from flask import Blueprint, request, make_response, jsonify, g
from decorators import jwt_required, admin_required
import bcrypt
import jwt
import globals
from bson import ObjectId
from datetime import datetime, timezone, timedelta

gyms = globals.db.gym

## Gym Members DB Collection
members = globals.db.members

users = globals.db.users

members_bp = Blueprint("members_bp", __name__)

@members_bp.route("/api/v1.0/gyms/members/<string:id>", methods=["GET"])
@jwt_required
def get_gym_members(id):

    data_to_return = []

    gym_members = members.find({
        "gym_id": id
    })

    for member in gym_members:

        user = users.find_one({
            "_id": member["user_id"]
        })

        if not user:
            continue

        data_to_return.append({
            "user_id": str(user["_id"]),
            "name": f"{user['first_name']} {user['last_name']}",
            "coach_role": member.get("coach_role", False),
            "owner_role": member.get("owner_role", False),
            "belt_rank": f"{user['belt_rank']}",
            "joined_at": member.get("joined_at")
        })

    return make_response(jsonify(data_to_return),200)

@members_bp.route("/api/v1.0/members", methods=["POST"])
@jwt_required
def add_member():

    data = request.get_json()

    user_id = data.get("user_id")
    gym_id = data.get("gym_id")

    if not user_id or not gym_id:
        return make_response(
            jsonify({"error": "user_id and gym_id are required"}),
            400
        )

    # Check membership doesn't already exist
    existing_member = members.find_one({
        "user_id": user_id,
        "gym_id": gym_id
    })

    if existing_member:
        return make_response(
            jsonify({"error": "User is already a member"}),
            409
        )

    timestamp = datetime.now(timezone.utc)

    member = {
        "_id": str(uuid.uuid4()),
        "gym_id": gym_id,
        "user_id": user_id,
        "role": "member",
        "coach_role": False,
        "owner_role": False,
        "joined_at": timestamp,
        "created_at": timestamp,
        "updated_at": timestamp
    }

    members.insert_one(member)

    return make_response(
        jsonify({
            "message": "Member added successfully",
            "member_id": member["_id"]
        }),
        201
    )

@members_bp.route("/api/v1.0/gym/<string:gym_id>/member/me", methods=["GET"])
@jwt_required
def getMyMemberData(gym_id):
    member = members.find_one({
        "gym_id": gym_id,
        "user_id": g.user_id
    })

    if member is None:
        return make_response(
            jsonify({"error": "Member info not found"}), 404
        )

    data_to_return = {
        "member_id": member["_id"],
        "gym_id": member["gym_id"],
        "user_id": member["user_id"],
        "role": member.get("role", "member"),
        "coach_role": member.get("coach_role", False),
        "owner_role": member.get("owner_role", False),
        "joined_at": member.get("joined_at"),
        "created_at": member.get("created_at"),
        "updated_at": member.get("updated_at")
    }

    return make_response(
        jsonify(data_to_return),
        200
    )