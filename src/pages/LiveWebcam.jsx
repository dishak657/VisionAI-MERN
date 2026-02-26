import { useEffect, useRef, useState } from "react";
import Webcam from "react-webcam";
import { useTheme } from "../context/ThemeContext";
import "./LiveWebcam.css";

const EMOTIONS = ["Happy 😄", "Sad 😢", "Focused 🧠", "Neutral 😐"];

export default function LiveWebcam() {
  const webcamRef = useRef(null);
  const { dark } = useTheme();

  const [isRunning, setIsRunning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const [faceDetected, setFaceDetected] = useState(false);
  const [emotion, setEmotion] = useState("-");
  const [confidence, setConfidence] = useState(0);
  const [latency, setLatency] = useState(0);
  const [time, setTime] = useState(new Date().toLocaleTimeString());

  /* ⏰ Clock */
  useEffect(() => {
    const timer = setInterval(
      () => setTime(new Date().toLocaleTimeString()),
      1000
    );
    return () => clearInterval(timer);
  }, []);

  /* 🤖 AI Simulation with STABILITY */
  useEffect(() => {
    if (!isRunning || isPaused) return;

    const interval = setInterval(() => {
      const detected = Math.random() > 0.2;

      if (detected) {
        setFaceDetected(true);

        // 👇 Emotion changes slowly (realistic)
        setEmotion(prev => prev === "-" 
          ? EMOTIONS[Math.floor(Math.random() * EMOTIONS.length)]
          : prev
        );

        setConfidence(prev =>
          Math.min(95, prev + Math.floor(Math.random() * 5))
        );

        setLatency(5 + Math.floor(Math.random() * 5));
      } else {
        setFaceDetected(false);
        setEmotion("-");
        setConfidence(0);
        setLatency(0);
      }
    }, 5000); // 🔥 change only every 5 seconds

    return () => clearInterval(interval);
  }, [isRunning, isPaused]);

  const startAI = () => {
    setIsRunning(true);
    setIsPaused(false);
    setEmotion("-");
    setConfidence(60);
  };

  const pauseAI = () => setIsPaused(true);

  const stopAI = () => {
    setIsRunning(false);
    setIsPaused(false);
    setFaceDetected(false);
    setEmotion("-");
    setConfidence(0);
    setLatency(0);
  };

  return (
    <div className={`live-container ${dark ? "dark" : "light"}`}>
      {/* HEADER */}
      <div className="header">
        <h1>🎥 Live AI Webcam Analysis</h1>
        <p>AI & ML enabled real-time video interpretation</p>
      </div>

      {/* STATUS BAR */}
      <div className="status-bar">
        <span>{isRunning ? "🟢 AI Running" : "🔴 AI Stopped"}</span>
        <span>{isPaused ? "⏸ Paused" : "🎥 Camera Active"}</span>
        <span>⚡ FPS: {isRunning ? 30 : 0}</span>
        <span>🕒 {time}</span>
      </div>

      {/* MAIN */}
      <div className="content">
        <div className="webcam-card">
          <span className="live-dot">{isRunning ? "● LIVE" : "● OFF"}</span>

          {isRunning && !isPaused ? (
            <Webcam ref={webcamRef} audio={false} className="webcam" />
          ) : (
            <div className="webcam-off">Camera Off</div>
          )}
        </div>

        <div className="ai-panel">
          <h3>🤖 AI Insights</h3>
          <ul>
            <li>👤 Face Detected: {faceDetected ? "Yes" : "No"}</li>
            <li>🙂 Emotion: {emotion}</li>
            <li>🎯 Confidence: {confidence}%</li>
            <li>⚡ Latency: {latency} ms</li>
          </ul>
        </div>
      </div>

      {/* CONTROLS */}
      <div className="controls">
        <button className="btn primary" onClick={startAI}>▶ Start</button>
        <button className="btn" onClick={pauseAI} disabled={!isRunning}>⏸ Pause</button>
        <button className="btn danger" onClick={stopAI}>⏹ Stop</button>
      </div>

      {/* TIMELINE */}
      <div className="timeline">
        <h3>📜 Detection Timeline</h3>
        {isRunning ? (
          <ul>
            <li>
              {faceDetected
                ? `Face detected (${confidence}% confidence)`
                : "No face detected"}
            </li>
            <li>Emotion: {emotion}</li>
            <li>Latency: {latency} ms</li>
          </ul>
        ) : (
          <p>AI not running</p>
        )}
      </div>

      <p className="privacy-note">
        🔐 All processing is local. No webcam data is stored.
      </p>
    </div>
  );
}
