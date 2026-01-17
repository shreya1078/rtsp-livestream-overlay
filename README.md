# RTSP Livestream Overlay Web Application

## Overview
This web application allows users to play a livestream video from an RTSP/HLS source and add custom overlays (text or image) on top of the video in real-time.

---

## Features
- Play livestream from user-provided RTSP/HLS URL
- Basic video controls: Play, Pause, Volume
- Add, move, resize, and delete overlays
- Supports text and image overlays
- Overlay positions and sizes are saved in MongoDB

---

## Technology Stack
- Frontend: React
- Backend: Python (Flask)
- Database: MongoDB
- Video Streaming: HLS (browser-compatible)

---

## Setup Instructions

### Backend
1. Go to `backend/` folder:
   ```bash
   cd backend
