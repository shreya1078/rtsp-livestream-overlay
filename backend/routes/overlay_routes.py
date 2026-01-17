from flask import Blueprint, request, jsonify
from bson.objectid import ObjectId
from config import overlays_collection

overlay_bp = Blueprint('overlay_bp', __name__)

# Helper: serialize MongoDB document to JSON
def serialize_overlay(overlay):
    return {
        "_id": str(overlay["_id"]),
        "type": overlay["type"],
        "content": overlay["content"],
        "position": overlay["position"],
        "size": overlay["size"]
    }

# ---------------------------
# GET all overlays
# ---------------------------
@overlay_bp.route("/api/overlay", methods=["GET"])
def get_overlays():
    overlays = list(overlays_collection.find())
    return jsonify({"overlays": [serialize_overlay(o) for o in overlays]}), 200

# ---------------------------
# POST new overlay
# ---------------------------
@overlay_bp.route("/api/overlay", methods=["POST"])
def create_overlay():
    data = request.json
    overlay = {
        "type": data.get("type", "text"),          # text or image
        "content": data.get("content", "New Text"),
        "position": data.get("position", {"x": 50, "y": 50}),
        "size": data.get("size", {"width": 150, "height": 50})
    }
    result = overlays_collection.insert_one(overlay)
    overlay["_id"] = str(result.inserted_id)
    return jsonify({"status": "success", "overlay": overlay}), 201

# ---------------------------
# PUT update overlay
# ---------------------------
@overlay_bp.route("/api/overlay/<overlay_id>", methods=["PUT"])
def update_overlay(overlay_id):
    data = request.json
    update_data = {}
    for field in ["type", "content", "position", "size"]:
        if field in data:
            update_data[field] = data[field]

    result = overlays_collection.update_one(
        {"_id": ObjectId(overlay_id)},
        {"$set": update_data}
    )

    if result.matched_count == 0:
        return jsonify({"error": "Overlay not found"}), 404

    overlay = overlays_collection.find_one({"_id": ObjectId(overlay_id)})
    return jsonify({"status": "updated", "overlay": serialize_overlay(overlay)}), 200

# ---------------------------
# DELETE overlay
# ---------------------------
@overlay_bp.route("/api/overlay/<overlay_id>", methods=["DELETE"])
def delete_overlay(overlay_id):
    result = overlays_collection.delete_one({"_id": ObjectId(overlay_id)})
    if result.deleted_count == 0:
        return jsonify({"error": "Overlay not found"}), 404
    return jsonify({"status": "deleted"}), 200
