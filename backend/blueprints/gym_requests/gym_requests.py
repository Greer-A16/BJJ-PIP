import uuid

from flask import Blueprint, request, make_response, jsonify, g
from decorators import jwt_required, admin_required
import bcrypt
import jwt
import globals
from bson import ObjectId
from datetime import datetime, timezone, timedelta

gym_requests_bp = Blueprint("gym_requests_bp", __name__)

gym_requests = globals.db.gym_requests

gyms = globals.db.gym

users = globals.db.users

members = globals.db.members

@gym_requests_bp.route("/api/v1.0/request-gym/<string:accessCode>", methods=["POST"])
@jwt_required
def request_access(accessCode):

    ## Fetching User ID from token
    user_id = g.user_id

    exists = gyms.find_one({"access_code": accessCode})

    if exists is None:
        return make_response(jsonify({"error": "Invalid Access Code"}), 404)

    existing_request = gym_requests.find_one({
        "user_id": user_id,
        "gym_id": exists["_id"]
    })


    if existing_request:
        return make_response(
            jsonify({"error": "Request already exists"}),
            400
        )
    
    request_info = {
        "user_id": user_id,
        "gym_id": exists["_id"],
        "status": "pending",
        "requested_at": datetime.now(timezone.utc)
    }

    gym_requests.insert_one(request_info)

    return make_response(
        jsonify({"message": "Gym access request submitted"}),
        201
    )

@gym_requests_bp.route("/api/v1.0/show_all_gym_requests",methods=["GET"])
@jwt_required
def show_all_gym_requests():

    owner_id = g.user_id

    gym = gyms.find_one({
        "owner_user_id": owner_id
    })

    if gym is None:
        return make_response(
            jsonify({"error": "Gym not found"}),
            404
        )

    requests = gym_requests.find({
        "gym_id": gym["_id"],
        "status": "pending"
    })

    results = []

    for req in requests:

        user = users.find_one({
            "_id": req["user_id"]
        })

        results.append({
            "request_id": str(req["_id"]),
            "user_name": f"{user['first_name']} {user['last_name']}",
            "status": req["status"]
        })

    return make_response(jsonify(results), 200)

@gym_requests_bp.route("/api/v1.0/gym_requests/<string:request_id>",methods=["PATCH"])
@jwt_required
def update_request(request_id):

    data = request.get_json()

    status = data.get("status")

    if status not in ["approved", "rejected"]:
        return make_response(
            jsonify({"error": "Invalid status"}),
            400
        )

    request_doc = gym_requests.find_one({
        "_id": ObjectId(request_id)
    })

    if request_doc is None:
        return make_response(
            jsonify({"error": "Request not found"}),
            404
        )
    if status == "approved":
    
        existing_member = members.find_one({
            "user_id": request_doc["user_id"],
            "gym_id": request_doc["gym_id"]
        })

        if not existing_member:

            timestamp = datetime.now(timezone.utc)

            members.insert_one({
                "_id": str(uuid.uuid4()),
                "gym_id": request_doc["gym_id"],
                "user_id": request_doc["user_id"],
                "role": "member",
                "coach_role": False,
                "owner_role": False,
                "joined_at": timestamp,
                "created_at": timestamp,
                "updated_at": timestamp
            })
            
    gym_requests.update_one(
        {"_id": ObjectId(request_id)},
        {
            "$set": {
                "status": status,
                "updated_at": datetime.now(timezone.utc)
            }
        }
    )

    return make_response(
        jsonify({"message": f"Request {status}"}),
        200
    )