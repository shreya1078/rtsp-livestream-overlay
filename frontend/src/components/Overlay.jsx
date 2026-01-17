import React from "react";
import { Rnd } from "react-rnd";
import "./Overlay.css";

const Overlay = ({ overlay, onUpdate, onDelete }) => {
  const { _id, type, content, position, size } = overlay;

  return (
    <Rnd
      size={{ width: size.width, height: size.height }}
      position={{ x: position.x, y: position.y }}
      bounds="parent"
      onDragStop={(e, d) => onUpdate(_id, { position: { x: d.x, y: d.y } })}
      onResizeStop={(e, direction, ref, delta, pos) =>
        onUpdate(_id, {
          size: { width: parseInt(ref.style.width), height: parseInt(ref.style.height) },
          position: pos,
        })
      }
      style={{
        border: "1px solid #00f",
        backgroundColor: type === "text" ? "rgba(255,255,255,0.7)" : "rgba(0,0,0,0.2)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "4px",
        position: "relative",
        borderRadius: "4px",
        boxShadow: "0 0 5px rgba(0,0,0,0.5)",
      }}
    >
      {type === "text" ? (
        <div style={{ pointerEvents: "none" }}>{content}</div>
      ) : (
        <img src={content} alt="overlay" style={{ width: "100%", height: "100%" }} />
      )}

      <button
        onClick={() => onDelete(_id)}
        style={{
          position: "absolute",
          top: "-10px",
          right: "-10px",
          background: "red",
          color: "#fff",
          border: "none",
          borderRadius: "50%",
          width: "20px",
          height: "20px",
          cursor: "pointer",
          fontSize: "12px",
          lineHeight: "18px",
        }}
        title="Delete overlay"
      >
        ×
      </button>
    </Rnd>
  );
};

export default Overlay;
