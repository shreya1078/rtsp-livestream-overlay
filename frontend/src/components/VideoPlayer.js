import React, { useRef, useEffect, useState } from "react";
import Hls from "hls.js";

const VideoPlayer = ({ streamUrl = "http://localhost:5000/stream/index.m3u8", autoPlay = true }) => {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!streamUrl || !videoRef.current) return;

    setLoading(true);
    setError(null);

    let hls;

    const startPlayback = () => {
      if (videoRef.current.paused && autoPlay) {
        videoRef.current.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
      }
    };

    // HLS.js for most browsers
    if (Hls.isSupported()) {
      hls = new Hls({ maxBufferLength: 30, liveSyncDuration: 3 });
      hls.loadSource(streamUrl);
      hls.attachMedia(videoRef.current);

      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        videoRef.current.playsInline = true;
        setLoading(false);
        startPlayback();
      });

      hls.on(Hls.Events.ERROR, (_, data) => {
        console.error("HLS error:", data);
        if (data.fatal) {
          setError(`Fatal HLS error: ${data.type} - ${data.details}`);
          setLoading(false);
        }
      });
    }
    // Safari / iOS native HLS fallback
    else if (videoRef.current.canPlayType("application/vnd.apple.mpegurl")) {
      videoRef.current.src = streamUrl;
      videoRef.current.playsInline = true;
      videoRef.current.onloadedmetadata = () => {
        setLoading(false);
        startPlayback();
      };
      videoRef.current.onerror = () => {
        setError("Failed to load stream.");
        setLoading(false);
      };
    }
    // Browser not supported
    else {
      setError("HLS not supported in this browser.");
      setLoading(false);
    }

    return () => {
      if (hls) hls.destroy();
    };
  }, [streamUrl, autoPlay]);

  const handlePlayPause = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const handleMuteToggle = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  return (
    <div style={{ width: "100%", height: "100%", position: "relative", backgroundColor: "#000" }}>
      {loading && (
        <div style={{
          position: "absolute", top: "50%", left: "50%",
          transform: "translate(-50%, -50%)", color: "#fff", fontWeight: "bold",
        }}>
          Loading stream...
        </div>
      )}

      {error && (
        <div style={{
          position: "absolute", top: "50%", left: "50%",
          transform: "translate(-50%, -50%)", color: "red", fontWeight: "bold",
        }}>
          {error}
        </div>
      )}

      <video
        ref={videoRef}
        muted={isMuted}
        style={{ width: "100%", height: "100%" }}
        playsInline
      />

      <div style={{ position: "absolute", bottom: "10px", left: "10px", display: "flex", gap: "8px" }}>
        <button onClick={handlePlayPause} style={{ padding: "6px 12px" }}>
          {isPlaying ? "Pause" : "Play"}
        </button>
        <button onClick={handleMuteToggle} style={{ padding: "6px 12px" }}>
          {isMuted ? "Unmute" : "Mute"}
        </button>
      </div>
    </div>
  );
};

export default VideoPlayer;
