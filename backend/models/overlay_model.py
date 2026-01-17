from config import overlays_collection
from bson.objectid import ObjectId

# Helper to serialize overlay
def serialize_overlay(overlay):
    return {
        "_id": str(overlay["_id"]),
        "type": overlay.get("type", "text"),
        "content": overlay.get("content", "New Text"),
        "position": overlay.get("position", {"x": 50, "y": 50}),
        "size": overlay.get("size", {"width": 150, "height": 50})
    }

# ---------------------------
# CREATE overlay
# ---------------------------
def create_overlay(data):
    result = overlays_collection.insert_one(data)
    overlay = overlays_collection.find_one({"_id": result.inserted_id})
    return serialize_overlay(overlay)

# ---------------------------
# GET all overlays
# ---------------------------
def get_all_overlays():
    overlays = list(overlays_collection.find())
    return [serialize_overlay(o) for o in overlays]

# ---------------------------
# UPDATE overlay
# ---------------------------
def update_overlay(overlay_id, data):
    result = overlays_collection.update_one(
        {"_id": ObjectId(overlay_id)},
        {"$set": data}
    )
    if result.matched_count == 0:
        return None
    overlay = overlays_collection.find_one({"_id": ObjectId(overlay_id)})
    return serialize_overlay(overlay)

# ---------------------------
# DELETE overlay
# ---------------------------
def delete_overlay(overlay_id):
    result = overlays_collection.delete_one({"_id": ObjectId(overlay_id)})
    return result.deleted_count > 0
