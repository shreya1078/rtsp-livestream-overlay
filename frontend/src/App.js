import React, { useState, useEffect } from "react";
import VideoPlayer from "./components/VideoPlayer";
import Overlay from "./components/Overlay";
import { getOverlays, updateOverlay, deleteOverlay } from "./services/api";
import "./App.css";

function App() {
  // -----------------------------
  // 1️⃣ Stream URL (dummy for now)
  // -----------------------------
  const streamUrl = "http://localhost:5000/stream/index.m3u8";

  // -----------------------------
  // 2️⃣ Overlay state
  // -----------------------------
  const [overlays, setOverlays] = useState([]);
  const [loadingOverlays, setLoadingOverlays] = useState(true);

  // -----------------------------
  // 3️⃣ Fetch overlays from backend
  // -----------------------------
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await getOverlays(); // should return { data: { overlays: [] } }
        setOverlays(res.data.overlays || []);
      } catch (error) {
        console.error("Error fetching overlays:", error);
      } finally {
        setLoadingOverlays(false);
      }
    };
    fetchData();
  }, []);

  // -----------------------------
  // 4️⃣ Update overlay
  // -----------------------------
  const handleUpdate = async (id, updatedFields) => {
    setOverlays(prev =>
      prev.map(overlay => (overlay._id === id ? { ...overlay, ...updatedFields } : overlay))
    );
    try {
      await updateOverlay(id, updatedFields);
    } catch (error) {
      console.error("Error updating overlay:", error);
    }
  };

  // -----------------------------
  // 5️⃣ Delete overlay
  // -----------------------------
  const handleDelete = async (id) => {
    setOverlays(prev => prev.filter(overlay => overlay._id !== id));
    try {
      await deleteOverlay(id);
    } catch (error) {
      console.error("Error deleting overlay:", error);
    }
  };

  // -----------------------------
  // 6️⃣ Render
  // -----------------------------
  return (
    <div className="app" style={{ width: "100%", height: "100vh", backgroundColor: "#000" }}>
      <div className="video-container" style={{ position: "relative", width: "100%", height: "100%" }}>
        {/* Video Player */}
        <VideoPlayer streamUrl={streamUrl} autoPlay={true} />

        {/* Overlay Loading */}
        {loadingOverlays && (
          <div
            style={{
              position: "absolute",
              top: "10px",
              left: "50%",
              transform: "translateX(-50%)",
              color: "#fff",
              fontWeight: "bold",
              backgroundColor: "rgba(0,0,0,0.5)",
              padding: "4px 8px",
              borderRadius: "4px",
            }}
          >
            Loading overlays...
          </div>
        )}

        {/* Render Overlays */}
        {overlays.map(overlay => (
          <Overlay
            key={overlay._id}
            overlay={overlay}
            onUpdate={handleUpdate}
            onDelete={handleDelete}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
