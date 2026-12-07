from datetime import datetime, timezone

from bson import ObjectId
from flask import Blueprint, g, jsonify, make_response, request
import globals

from backend.decorators import jwt_required


scheduled_classes_bp = Blueprint("scheduled_classes_bp", __name__)

gyms = globals.db.gyms

scheduled_classes = globals.db.scheduled_classes

@scheduled_classes_bp.route("/api/v1.0/scheduled_classes",methods=["POST"])
@jwt_required
def create_scheduled_class():

    user_id = g.user_id

    required_fields = [
        "gym_id",
        "name",
        "coach_id",
        "start_date",
        "end_date",
        "start_time",
        "duration_minutes",
        "capacity"
    ]

    if not all(
        field in request.form
        for field in required_fields
    ):
        return make_response(
            jsonify({"error": "Missing form data"}),
            400
        )

    gym = gyms.find_one({
        "_id": ObjectId(request.form["gym_id"])
    })

    if gym is None:
        return make_response(
            jsonify({"error": "Invalid gym ID"}),
            404
        )

    now = datetime.now(timezone.utc)

    days_of_week = request.form.getlist("days_of_week")

    new_scheduled_class = {

        "gym_id": request.form["gym_id"],

        "created_by": user_id,

        "name": request.form["name"],

        "description": request.form.get(
            "description",
            ""
        ),

        "coach_id": request.form["coach_id"],

        "start_date": request.form["start_date"],

        "end_date": request.form["end_date"],

        "days_of_week": [
            int(day)
            for day in days_of_week
        ],

        "start_time": request.form["start_time"],

        "duration_minutes": int(
            request.form["duration_minutes"]
        ),

        "capacity": int(
            request.form["capacity"]
        ),

        "active": True,

        "created_at": now,
        "updated_at": now
    }

    result = scheduled_classes.insert_one(
        new_scheduled_class
    )

    return make_response(
        jsonify({
            "scheduled_class_id":
                str(result.inserted_id)
        }),
        201
    )
