from datetime import datetime, timedelta, timezone

from bson import ObjectId
from flask import Blueprint, g, jsonify, make_response, request
from decorators import jwt_required
import globals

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
        "capacity",
        "days_of_week",
        "class_type",
        "attire"
    ]

    if not all(
        field in request.form
        for field in required_fields
    ):
        return make_response(
            jsonify({"error": "Missing form data"}),
            400
        )

    # gym = gyms.find_one({
    #     "_id": request.form["gym_id"]
    # })

    # if gym is None:
    #     return make_response(
    #         jsonify({"error": "Invalid gym ID"}),
    #         404
    #     )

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

        "class_type": request.form["class_type"],

        "attire": request.form["attire"],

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

@scheduled_classes_bp.route("/api/v1.0/gym/<string:gym_id>/scheduled_classes",methods=["GET"])
@jwt_required
def getScheduledClasses(gym_id):

    year = int(request.args.get("year"))
    month = int(request.args.get("month"))

    start_of_month = datetime(year, month, 1)

    if month == 12:
        end_of_month = datetime(year + 1, 1, 1)
    else:
        end_of_month = datetime(year, month + 1, 1)

    classes = list(
        scheduled_classes.find({
            "gym_id": gym_id
        })
    )

    result = {}

    for scheduled_class in classes:

        schedule_start = datetime.strptime(
            scheduled_class["start_date"],
            "%Y-%m-%d"
        )

        schedule_end = datetime.strptime(
            scheduled_class["end_date"],
            "%Y-%m-%d"
        )

        current = max(schedule_start, start_of_month)

        while current < min(schedule_end, end_of_month):

            weekday = current.isoweekday()

            if weekday in scheduled_class["days_of_week"]:

                date_key = current.strftime("%Y-%m-%d")

                if date_key not in result:
                    result[date_key] = []

                result[date_key].append({
                    "scheduled_class_id": str(
                        scheduled_class["_id"]
                    ),
                    "name": scheduled_class["name"],
                    "description": scheduled_class["description"],
                    "start_time": scheduled_class["start_time"],
                    "duration_minutes":
                        scheduled_class["duration_minutes"],
                    "coach_id":
                        scheduled_class["coach_id"],
                    "capacity":
                        scheduled_class["capacity"],
                    "class_type":
                        scheduled_class["class_type"],
                    "attire":
                        scheduled_class["attire"]
                })

            current += timedelta(days=1)

    return jsonify(result), 200

@scheduled_classes_bp.route(
    "/api/v1.0/scheduled_classes/<string:scheduled_class_id>/instance",
    methods=["GET"]
)
def getScheduledClassInstance(scheduled_class_id):

    session_date = request.args.get("date")

    scheduled_class = scheduled_classes.find_one({
        "_id": ObjectId(scheduled_class_id)
    })

    if scheduled_class is None:
        return make_response(
            jsonify({"error": "Class not found"}),
            404
        )

    return make_response(
        jsonify({
            "scheduled_class_id": str(scheduled_class["_id"]),
            "session_date": session_date,
            "name": scheduled_class["name"],
            "description": scheduled_class["description"],
            "coach_id": scheduled_class["coach_id"],
            "start_time": scheduled_class["start_time"],
            "duration_minutes":
                scheduled_class["duration_minutes"],
            "capacity":
                scheduled_class["capacity"],
            "class_type":
                scheduled_class["class_type"],
            "attire":
                scheduled_class["attire"]
        }),
        200
    )