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
            "joined_at": member.get("joined_at")
        })

    return make_response(jsonify(data_to_return),200)