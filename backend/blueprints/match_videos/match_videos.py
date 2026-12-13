from flask import Blueprint, request, make_response, jsonify, g
from decorators import jwt_required
import globals

from bson import ObjectId
from datetime import datetime, timezone

import os
from werkzeug.utils import secure_filename

match_videos_bp = Blueprint("match_videos_bp",__name__)

match_videos = globals.db.match_videos
matches = globals.db.matches

UPLOAD_FOLDER = r"C:\Users\Ashton Greer\Desktop\COM668\assets\videos"

os.makedirs(
    UPLOAD_FOLDER,
    exist_ok=True
)

@match_videos_bp.route(
    "/api/v1.0/match_videos",
    methods=["POST"]
)
@jwt_required
def create_match_video():

    if "match_id" not in request.form:
        return make_response(
            jsonify({
                "error": "Match ID required"
            }),
            400
        )

    if "video" not in request.files:
        return make_response(
            jsonify({
                "error": "Video file required"
            }),
            400
        )

    match = matches.find_one({
        "_id": ObjectId(
            request.form["match_id"]
        ),
        "user_id": g.user_id
    })

    if match is None:
        return make_response(
            jsonify({
                "error": "Match not found"
            }),
            404
        )

    video = request.files["video"]

    if video.filename == "":
        return make_response(
            jsonify({
                "error": "No file selected"
            }),
            400
        )

    filename = secure_filename(
        video.filename
    )

    stored_filename = (
        f"{datetime.now().timestamp()}_{filename}"
    )

    filepath = os.path.join(
        UPLOAD_FOLDER,
        stored_filename
    )

    video.save(filepath)

    now = datetime.now(
        timezone.utc
    )

    new_video = {

        "match_id":
            request.form["match_id"],

        "user_id":
            g.user_id,

        "file_name":
            filename,

        "file_path":
            filepath,

        "created_at":
            now,

        "updated_at":
            now
    }

    result = match_videos.insert_one(
        new_video
    )

    return make_response(
        jsonify({
            "id":
                str(result.inserted_id)
        }),
        201
    )

@match_videos_bp.route(
    "/api/v1.0/matches/<string:match_id>/video",
    methods=["GET"]
)
@jwt_required
def get_match_video(match_id):

    video = match_videos.find_one({
        "match_id": match_id,
        "user_id": g.user_id
    })

    if video is None:
        return make_response(
            jsonify({
                "error": "Video not found"
            }),
            404
        )

    video["_id"] = str(
        video["_id"]
    )

    return make_response(
        jsonify(video),
        200
    )

