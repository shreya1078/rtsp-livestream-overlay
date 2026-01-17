import React, { useState } from "react";
import VideoPlayer from "../components/VideoPlayer";
import OverlayManager from "../components/OverlayManager";

const LiveStream = () => {
  const [url, setUrl] = useState("");
  const [streamUrl, setStreamUrl] = useState("");

  const handleStart = () => {
    if (!url.trim()) {
      alert("Please enter a valid RTSP/HLS URL");
      return;
    }
    // You can later call backend to convert RTSP → HLS if needed
    setStreamUrl(url);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>RTSP Livestream Overlay App</h1>

      <div style={{ marginBottom: "10px" }}>
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="Enter RTSP/HLS URL"
          style={{ width: "400px", padding: "8px" }}
        />
        <button
          onClick={handleStart}
          style={{ padding: "8px 16px", marginLeft: "10px", cursor: "pointer" }}
        >
          Start Stream
        </button>
      </div>

      {streamUrl && (
        <div
          style={{
            width: "800px",
            height: "450px",
            position: "relative", // MUST be relative for absolute overlays
            border: "1px solid #ccc",
          }}
        >
          {/* Video Player */}
          <VideoPlayer streamUrl={streamUrl} />

          {/* Overlay Manager */}
          <OverlayManager />
        </div>
      )}
    </div>
  );
};

export default LiveStream;
