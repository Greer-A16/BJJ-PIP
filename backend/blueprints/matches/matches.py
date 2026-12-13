from flask import Blueprint, request, make_response, jsonify, g
from decorators import jwt_required, admin_required
import globals

from bson import ObjectId
from datetime import datetime, timezone

matches_bp = Blueprint("matches_bp", __name__)

matches = globals.db.matches

@matches_bp.route("/api/v1.0/matches", methods=["POST"])
@jwt_required
def create_match():

    required_fields = [
        "title",
        "match_date",
        "match_type",
        "attire",
        "result",
        "result_method",
        "duration_seconds"
    ]

    if not all(field in request.form for field in required_fields):
        return make_response(
            jsonify({"error": "Missing form data"}),
            400
        )

    now = datetime.now(timezone.utc)

    new_match = {
        "user_id": g.user_id,
        "title": request.form["title"],
        "match_date": request.form["match_date"],
        "match_type": request.form["match_type"],
        "attire": request.form["attire"],
        "result": request.form["result"],
        "result_method": request.form["result_method"],
        "duration_seconds": int( request.form["duration_seconds"] ),
        "notes": request.form.get("notes", ""),
        "competition": request.form.get("competition", ""),
        "opponent_name": request.form.get("opponent_name", ""),
        "created_at": now,
        "updated_at": now
    }

    result = matches.insert_one(new_match)

    return make_response(
        jsonify({"id": str(result.inserted_id)}),
        201
    )

@matches_bp.route("/api/v1.0/matches/me", methods=["GET"])
@jwt_required
def get_user_matches():

    data_to_return = []

    for match in list(
        matches.find({"user_id": g.user_id})
    ):

        match["_id"] = str(match["_id"])

        data_to_return.append(match)

    return make_response(
        jsonify(data_to_return),
        200
    )

@matches_bp.route("/api/v1.0/matches/<string:id>", methods=["GET"])
@jwt_required
def show_one_match(id):

    match = matches.find_one({
        "_id": ObjectId(id),
        "user_id": g.user_id
    })

    if match is None:
        return make_response(
            jsonify({"error": "Match Not Found"}),
            404
        )

    match["_id"] = str(match["_id"])

    return make_response(
        jsonify(match),
        200
    )