from datetime import datetime, timedelta, timezone

from bson import ObjectId
from flask import Blueprint, g, jsonify, make_response, request
from decorators import jwt_required
import globals

class_sessions_bp = Blueprint("class_sessions_bp", __name__)

scheduled_classes = globals.db.scheduled_classes

class_sessions = globals.db.class_sessions

class_attendance = globals.db.class_attendance

@class_sessions_bp.route(
    "/api/v1.0/class_sessions/register",
    methods=["POST"]
)
@jwt_required
def register_for_class():
    user_id = g.user_id

    scheduled_class_id = request.json.get(
        "scheduled_class_id"
    )

    session_date = request.json.get(
        "session_date"
    )

    existing_session = class_sessions.find_one({
        "scheduled_class_id": scheduled_class_id,
        "session_date": session_date
    })

    if existing_session is None:
        scheduled_class = scheduled_classes.find_one({
            "_id": ObjectId(
                scheduled_class_id
            )
        })
        new_session = {

            "gym_id":
                scheduled_class["gym_id"],

            "scheduled_class_id":
                scheduled_class_id,

            "session_date":
                session_date,

            "name":
                scheduled_class["name"],

            "description":
                scheduled_class["description"],

            "coach_id":
                scheduled_class["coach_id"],

            "start_time":
                scheduled_class["start_time"],

            "duration_minutes":
                scheduled_class["duration_minutes"],

            "capacity":
                scheduled_class["capacity"],

            "class_type":
                scheduled_class["class_type"],

            "attire":
                scheduled_class["attire"],

            "created_at":
                datetime.utcnow()
        }

        result = class_sessions.insert_one(
            new_session
        )

        session_id = str(
            result.inserted_id
        )
    else:
        session_id = str(
            existing_session["_id"]
        )

    existing_attendance = class_attendance.find_one({
        "class_session_id":
            session_id,
        "user_id":
            user_id
    })

    if existing_attendance is not None:

        return make_response(
            jsonify({
                "error":
                    "Already registered"
            }),400
        )

    attendance_count =class_attendance.count_documents({
        "class_session_id":
            session_id
    })

    session = class_sessions.find_one({
        "_id":
            ObjectId(session_id)
    })

    if attendance_count >= session["capacity"]:

        return make_response(
            jsonify({
                "error":
                    "Class full"
            }),
            400
        )
    class_attendance.insert_one({

        "class_session_id":
            session_id,

        "user_id":
            user_id,

        "registered_at":
            datetime.utcnow(),

        "status":
            "registered"
    })

    return make_response(
        jsonify({
            "message":
                "Registered successfully",

            "class_session_id":
                session_id
        }),
        201
    )