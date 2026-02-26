import { useState } from "react";
import "./LiveWebcam.css";

export default function URLAnalysis() {
  const [videoURL, setVideoURL] = useState("");
  const [category, setCategory] = useState("");
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  // 🔗 REAL BACKEND API CALL
  const startAnalysis = async () => {
    if (!videoURL || !category) {
      alert("Please enter video URL and select video type");
      return;
    }

    setAnalyzing(true);
    setResult(null);
    setError("");

    try {
      const response = await fetch(
        "http://localhost:4000/api/analysis/url",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            url: videoURL,
            category: category
          })
        }
      );

      if (!response.ok) {
        throw new Error("Backend error");
      }

      const data = await response.json();
      setResult(data);
    } catch (err) {
      setError("❌ Failed to connect to backend");
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="live-container">
      {/* HEADER */}
      <div className="header">
        <h1>🔗 URL-based Video Analysis</h1>
        <p>AI/ML-enabled analytics for remote video sources</p>
      </div>

      {/* INPUT */}
      <div className="project-desc">
        <h3>📥 Enter Video URL</h3>
        <input
          type="text"
          placeholder="Paste video URL here"
          value={videoURL}
          onChange={(e) => setVideoURL(e.target.value)}
          style={{
            width: "100%",
            padding: "14px",
            borderRadius: "12px",
            border: "none"
          }}
        />

        <h3 style={{ marginTop: "20px" }}>📂 Select Video Type</h3>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            borderRadius: "12px"
          }}
        >
          <option value="">-- Select --</option>
          <option value="human">Human / Lecture</option>
          <option value="recipe">Cooking / Recipe</option>
          <option value="sports">Sports</option>
          <option value="traffic">Traffic</option>
          <option value="animation">Animation</option>
        </select>

        <button
          className="btn primary"
          style={{ marginTop: "20px" }}
          onClick={startAnalysis}
        >
          ▶ Analyze Video
        </button>
      </div>

      {/* STATUS */}
      {analyzing && (
        <div className="timeline">
          <p>⏳ Analyzing video using backend AI service...</p>
        </div>
      )}

      {/* ERROR */}
      {error && (
        <div className="timeline">
          <p style={{ color: "red" }}>{error}</p>
        </div>
      )}

      {/* RESULTS */}
      {result && (
        <div className="timeline">
          <h3>📊 Analysis Results</h3>
          <ul>
            <li>🧍 Activity: {result.activity}</li>
            <li>🏃 Motion Level: {result.motion}</li>
            <li>🎯 Confidence: {result.confidence}</li>
            <li>🧠 Interpretation: {result.interpretation}</li>
          </ul>
        </div>
      )}

      {/* FOOTER */}
      <p className="privacy-note">
        🔐 This analysis is powered by backend APIs (simulation removed).
      </p>
    </div>
  );
}
