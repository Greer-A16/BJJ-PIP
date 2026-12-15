from flask import Blueprint, request, make_response, jsonify, g, send_file
from decorators import jwt_required
import globals

from bson import ObjectId
from datetime import datetime, timezone

match_analysis_bp = Blueprint("match_analysis_bp", __name__)

match_analysis = globals.db.match_analysis
matches = globals.db.matches

@match_analysis_bp.route(
    "/api/v1.0/match_analysis",
    methods=["POST"]
)
@jwt_required
def create_match_analysis():

    required_fields = [
        "match_id",
        "name"
    ]

    if not all(
        field in request.form
        for field in required_fields
    ):
        return make_response(
            jsonify({"error": "Missing form data"}),
            400
        )

    match = matches.find_one({
        "_id": ObjectId(
            request.form["match_id"]
        )
    })

    if match is None:
        return make_response(
            jsonify({"error": "Match not found"}),
            404
        )

    now = datetime.now(timezone.utc)

    new_analysis = {

        "match_id": request.form["match_id"],

        "user_id": g.user_id,

        "name": request.form["name"],

        "description": request.form.get(
            "description",
            ""
        ),

        "created_at": now,

        "updated_at": now
    }

    result = match_analysis.insert_one(
        new_analysis
    )

    return make_response(
        jsonify({
            "id": str(
                result.inserted_id
            )
        }),
        201
    )

@match_analysis_bp.route(
    "/api/v1.0/match_analysis/<string:id>",
    methods=["GET"]
)
@jwt_required
def show_one_analysis(id):

    analysis = match_analysis.find_one({
        "_id": ObjectId(id),
        "user_id": g.user_id
    })

    if analysis is None:
        return make_response(
            jsonify({
                "error": "Analysis not found"
            }),
            404
        )

    analysis["_id"] = str(
        analysis["_id"]
    )

    return make_response(
        jsonify(analysis),
        200
    )

@match_analysis_bp.route(
    "/api/v1.0/matches/<string:match_id>/analysis",
    methods=["GET"]
)
@jwt_required
def get_match_analysis(match_id):

    data_to_return = []

    for analysis in match_analysis.find({
        "match_id": match_id,
        "user_id": g.user_id
    }):

        analysis["_id"] = str(
            analysis["_id"]
        )

        data_to_return.append(
            analysis
        )

    return make_response(
        jsonify(data_to_return),
        200
    )

@match_analysis_bp.route("/api/v1.0/video_stream/<string:video_id>")
def video_stream(video_id):
    video = globals.db.match_videos.find_one({
        "_id": ObjectId(video_id)
    })
 
    if video is None:
        return {
            "error": "Video not found"
        }, 404
 
    return send_file(
        video["file_path"],
        mimetype="video/mp4"
    )
