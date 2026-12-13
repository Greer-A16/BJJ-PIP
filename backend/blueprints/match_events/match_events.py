from flask import Blueprint, request, make_response, jsonify, g
from decorators import jwt_required
import globals

from bson import ObjectId
from datetime import datetime, timezone

match_events_bp = Blueprint("match_events_bp", __name__)

match_events = globals.db.match_events
match_analyses = globals.db.match_analyses


@match_events_bp.route(
    "/api/v1.0/match_events",
    methods=["POST"]
)
@jwt_required
def create_match_event():

    required_fields = [
        "analysis_id",
        "timestamp_seconds",
        "event_type"
    ]

    if not all(
        field in request.form
        for field in required_fields
    ):
        return make_response(
            jsonify({"error": "Missing form data"}),
            400
        )

    analysis = match_analyses.find_one({
        "_id": ObjectId(
            request.form["analysis_id"]
        )
    })

    if analysis is None:
        return make_response(
            jsonify({
                "error": "Analysis not found"
            }),
            404
        )

    if analysis["user_id"] != g.user_id:
        return make_response(
            jsonify({
                "error": "You can only add events to your own analyses"
            }),
            403
        )

    now = datetime.now(timezone.utc)

    new_event = {

        "analysis_id":
            request.form["analysis_id"],

        "user_id":
            g.user_id,

        "timestamp_seconds":
            float(
                request.form["timestamp_seconds"]
            ),

        "event_type":
            request.form["event_type"],

        "technique_id":
            request.form.get(
                "technique_id"
            ),

        "position_id":
            request.form.get(
                "position_id"
            ),

        "competitor":
            request.form.get(
                "competitor"
            ),

        "points_for":
            int(
                request.form.get(
                    "points_for",
                    0
                )
            ),

        "points_against":
            int(
                request.form.get(
                    "points_against",
                    0
                )
            ),

        "annotation":
            request.form.get(
                "annotation",
                ""
            ),

        "created_at":
            now,

        "updated_at":
            now
    }

    result = match_events.insert_one(
        new_event
    )

    return make_response(
        jsonify({
            "id": str(
                result.inserted_id
            )
        }),
        201
    )

@match_events_bp.route(
    "/api/v1.0/match_analyses/<string:analysis_id>/events",
    methods=["GET"]
)
@jwt_required
def get_analysis_events(
    analysis_id
):

    analysis = match_analyses.find_one({
        "_id": ObjectId(
            analysis_id
        ),
        "user_id": g.user_id
    })

    if analysis is None:
        return make_response(
            jsonify({
                "error": "Analysis not found"
            }),
            404
        )

    data_to_return = []

    for event in match_events.find({
        "analysis_id": analysis_id
    }).sort(
        "timestamp_seconds",
        1
    ):

        event["_id"] = str(
            event["_id"]
        )

        data_to_return.append(
            event
        )

    return make_response(
        jsonify(data_to_return),
        200
    )

@match_events_bp.route(
    "/api/v1.0/match_events/<string:id>",
    methods=["GET"]
)
@jwt_required
def show_one_event(id):

    event = match_events.find_one({
        "_id": ObjectId(id),
        "user_id": g.user_id
    })

    if event is None:
        return make_response(
            jsonify({
                "error": "Event not found"
            }),
            404
        )

    event["_id"] = str(event["_id"])

    return make_response(
        jsonify(event),
        200
    )