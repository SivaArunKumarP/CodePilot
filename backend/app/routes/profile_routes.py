from flask import Blueprint, jsonify

from flask_jwt_extended import (
    jwt_required,
    get_jwt_identity
)

from app.services.profile_service import get_profile

profile_bp = Blueprint("profile", __name__)


@profile_bp.route("", methods=["GET"])
@jwt_required()
def profile():

    user_id = int(get_jwt_identity())

    return jsonify(get_profile(user_id))