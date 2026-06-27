from flask import Blueprint, jsonify, request

from flask_jwt_extended import (
    jwt_required,
    get_jwt_identity
)

from app.services.workspace_service import (
    add_record,
    get_records,
    update_record,
    delete_record,
    toggle_favorite
)

workspace_bp = Blueprint("workspace", __name__)


@workspace_bp.route("/add", methods=["POST"])
@jwt_required()
def add():

    data = request.get_json()

    data["user_id"] = int(get_jwt_identity())

    add_record(data)

    return jsonify({
        "message": "Record Added"
    }), 201


@workspace_bp.route("/all", methods=["GET"])
@jwt_required()
def all_records():

    user_id = int(get_jwt_identity())

    return jsonify(get_records(user_id)), 200


@workspace_bp.route("/update/<int:record_id>", methods=["PUT"])
@jwt_required()
def update(record_id):

    user_id = int(get_jwt_identity())

    data = request.get_json()

    update_record(
        record_id,
        user_id,
        data
    )

    return jsonify({
        "message": "Record Updated"
    })


@workspace_bp.route("/delete/<int:record_id>", methods=["DELETE"])
@jwt_required()
def delete(record_id):

    user_id = int(get_jwt_identity())

    delete_record(
        record_id,
        user_id
    )

    return jsonify({
        "message": "Record Deleted"
    })


@workspace_bp.route("/favorite/<int:record_id>", methods=["PUT"])
@jwt_required()
def favorite(record_id):

    user_id = int(get_jwt_identity())

    toggle_favorite(
        record_id,
        user_id
    )

    return jsonify({
        "message": "Favorite Updated"
    })