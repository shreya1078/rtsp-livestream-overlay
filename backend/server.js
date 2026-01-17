const express = require("express");
const path = require("path");
const cors = require("cors");
const { spawn } = require("child_process");
const fs = require("fs");

const app = express();
const PORT = 5000;

// ----------------------------
// 1️⃣ Enable CORS
// ----------------------------
app.use(cors());

// ----------------------------
// 2️⃣ Ensure public/stream exists
// ----------------------------
const outputFolder = path.join(__dirname, "public/stream");
if (!fs.existsSync(outputFolder)) {
  fs.mkdirSync(outputFolder, { recursive: true });
  console.log("Created folder:", outputFolder);
}

// ----------------------------
// 3️⃣ Serve HLS files
// ----------------------------
app.use("/stream", express.static(outputFolder));
app.get("/", (req, res) => {
  res.send("Backend running. Access HLS at /stream/live.m3u8 or /stream/index.m3u8");
});

// ----------------------------
// 4️⃣ FFmpeg function to create HLS from RTSP
// ----------------------------
function startFFmpeg(rtspUrl, hlsFile) {
  const ffmpegArgs = [
    "-i", rtspUrl,
    "-c:v", "copy",
    "-c:a", "aac",
    "-f", "hls",
    "-hls_time", "4",
    "-hls_list_size", "5",
    "-hls_flags", "delete_segments+append_list",
    hlsFile
  ];

  console.log("Starting FFmpeg for:", rtspUrl);
  const ffmpeg = spawn("ffmpeg", ffmpegArgs);

  ffmpeg.stdout.on("data", data => console.log(`FFmpeg: ${data}`));
  ffmpeg.stderr.on("data", data => console.error(`FFmpeg: ${data}`));

  ffmpeg.on("close", code => console.log(`FFmpeg exited with code ${code}`));
}

// ----------------------------
// 5️⃣ Choose RTSP or dummy stream
// ----------------------------

// Real camera RTSP URL (replace with your camera URL)
let rtspUrl = ""; // leave blank for dummy
let hlsFile = path.join(outputFolder, "live.m3u8");

if (!rtspUrl) {
  // Dummy black video + silent audio
  console.log("No RTSP URL set, using dummy HLS stream...");
  hlsFile = path.join(outputFolder, "index.m3u8");

  const ffmpegArgs = [
    "-f", "lavfi",
    "-i", "color=c=black:s=640x360:r=30",
    "-f", "lavfi",
    "-i", "anullsrc",
    "-c:v", "libx264",
    "-preset", "ultrafast",
    "-t", "00:10:00",
    "-c:a", "aac",
    "-f", "hls",
    "-hls_time", "2",
    "-hls_list_size", "5",
    "-hls_flags", "delete_segments+append_list",
    hlsFile
  ];

  const ffmpeg = spawn("ffmpeg", ffmpegArgs);

  ffmpeg.stdout.on("data", data => console.log(`FFmpeg: ${data}`));
  ffmpeg.stderr.on("data", data => console.error(`FFmpeg: ${data}`));

  ffmpeg.on("close", code => console.log(`Dummy FFmpeg exited with code ${code}`));
} else {
  // Start real RTSP HLS
  startFFmpeg(rtspUrl, hlsFile);
}

// ----------------------------
// 6️⃣ Start Express server
// ----------------------------
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
  console.log(`HLS stream available at http://localhost:${PORT}/stream/${path.basename(hlsFile)}`);
});
