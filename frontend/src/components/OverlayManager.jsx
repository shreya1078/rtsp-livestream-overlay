import React, { useEffect, useState } from "react";
import Overlay from "./Overlay";
import {
  getOverlays,
  createOverlay,
  updateOverlay,
  deleteOverlay,
} from "../services/api"; // Make sure your api.js has these functions

const OverlayManager = () => {
  const [overlays, setOverlays] = useState([]);

  // Fetch overlays from backend on load
  useEffect(() => {
    fetchOverlays();
  }, []);

  const fetchOverlays = async () => {
    try {
      const res = await getOverlays(); // GET /api/overlay
      setOverlays(res.data.overlays);
    } catch (err) {
      console.error("Failed to fetch overlays:", err);
    }
  };

  // Create a new overlay
  const handleCreate = async (type) => {
    const newOverlay = {
      type: type, // "text" or "image"
      content: type === "text" ? "New Text" : "https://via.placeholder.com/150",
      position: { x: 50, y: 50 },
      size: { width: 150, height: 50 },
    };

    try {
      const res = await createOverlay(newOverlay); // POST /api/overlay
      setOverlays([...overlays, res.data.overlay]);
    } catch (err) {
      console.error("Failed to create overlay:", err);
    }
  };

  // Update overlay (position, size, content)
  const handleUpdate = async (id, updatedData) => {
    try {
      const res = await updateOverlay(id, updatedData); // PUT /api/overlay/:id
      setOverlays(
        overlays.map((o) => (o._id === id ? res.data.overlay : o))
      );
    } catch (err) {
      console.error("Failed to update overlay:", err);
    }
  };

  // Delete overlay
  const handleDelete = async (id) => {
    try {
      await deleteOverlay(id); // DELETE /api/overlay/:id
      setOverlays(overlays.filter((o) => o._id !== id));
    } catch (err) {
      console.error("Failed to delete overlay:", err);
    }
  };

  return (
    <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}>
      {/* Buttons to create new overlays */}
      <div style={{ position: "absolute", top: 10, left: 10, zIndex: 1000 }}>
        <button onClick={() => handleCreate("text")}>Add Text</button>
        <button onClick={() => handleCreate("image")} style={{ marginLeft: "10px" }}>
          Add Image
        </button>
      </div>

      {/* Render all overlays */}
      {overlays.map((overlay) => (
        <Overlay
          key={overlay._id}
          overlay={overlay}
          onUpdate={handleUpdate}
          onDelete={handleDelete}
        />
      ))}
    </div>
  );
};

export default OverlayManager;
