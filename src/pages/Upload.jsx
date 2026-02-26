import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  FiUploadCloud,
  FiCheckSquare,
  FiVideo,
  FiAlertTriangle,
} from "react-icons/fi";

const card = {
  background: "rgba(255,255,255,0.05)",
  borderRadius: "18px",
  padding: "24px",
  boxShadow: "0 30px 80px rgba(0,0,0,0.45)",
};

export default function Upload() {
  const navigate = useNavigate();

  const [file, setFile] = useState(null);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);

  // ✅ FIX: all false initially
  const [options, setOptions] = useState({
    object: false,
    activity: false,
    scene: false,
    anomaly: false,
  });

  function toggle(key) {
    setOptions((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  const canStart =
    file &&
    title.trim() &&
    Object.values(options).some((v) => v === true);

  const startAnalysis = async () => {
    if (!canStart) return;

    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("video", file);
      formData.append("title", title);
      formData.append("options", JSON.stringify(options));

      const res = await fetch(
        "http://localhost:4000/api/analysis/upload",
        {
          method: "POST",
          body: formData,
        }
      );

      if (!res.ok) throw new Error("Backend error");

      const data = await res.json();

      // ✅ after successful analysis
      navigate("/dashboard");
    } catch (err) {
      alert("❌ Backend not reachable");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      style={{ maxWidth: "1100px", margin: "0 auto" }}
    >
      <h1 style={{ fontSize: "34px", fontWeight: 700 }}>Upload Video</h1>

      {/* UPLOAD */}
      <div style={{ ...card, marginTop: "30px", textAlign: "center" }}>
        <FiUploadCloud size={50} />
        <h2>Drop your video here or click to browse</h2>

        <label
          style={{
            display: "inline-block",
            marginTop: "18px",
            padding: "12px 26px",
            background: "#38bdf8",
            color: "#020617",
            borderRadius: "12px",
            cursor: "pointer",
            fontWeight: 600,
          }}
        >
          Select Video
          <input
            type="file"
            hidden
            accept="video/*"
            onChange={(e) => setFile(e.target.files[0])}
          />
        </label>

        {file && <p>Selected: {file.name}</p>}
      </div>

      {/* DETAILS */}
      <div style={{ ...card, marginTop: "30px" }}>
        <h2>Analysis Details</h2>
        <input
          placeholder="Enter analysis title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{
            width: "100%",
            padding: "14px",
            borderRadius: "10px",
            background: "rgba(255,255,255,0.06)",
            color: "white",
            border: "1px solid rgba(255,255,255,0.1)",
          }}
        />
      </div>

      {/* OPTIONS */}
      <div style={{ ...card, marginTop: "30px" }}>
        <h2>Analysis Options</h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))",
            gap: "20px",
          }}
        >
          <Option
            icon={<FiVideo />}
            title="Object Detection"
            active={options.object}
            onClick={() => toggle("object")}
          />
          <Option
            icon={<FiCheckSquare />}
            title="Activity Recognition"
            active={options.activity}
            onClick={() => toggle("activity")}
          />
          <Option
            icon={<FiVideo />}
            title="Scene Description"
            active={options.scene}
            onClick={() => toggle("scene")}
          />
          <Option
            icon={<FiAlertTriangle />}
            title="Anomaly Detection"
            active={options.anomaly}
            onClick={() => toggle("anomaly")}
          />
        </div>
      </div>

      {/* BUTTON */}
      <button
        disabled={!canStart || loading}
        onClick={startAnalysis}
        style={{
          marginTop: "40px",
          width: "100%",
          padding: "16px",
          borderRadius: "14px",
          background: canStart ? "#38bdf8" : "#94a3b8",
          color: "#020617",
          fontWeight: 700,
          cursor: canStart ? "pointer" : "not-allowed",
        }}
      >
        {loading ? "Analyzing..." : "Start Analysis →"}
      </button>
    </motion.div>
  );
}

function Option({ icon, title, active, onClick }) {
  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      onClick={onClick}
      style={{
        padding: "18px",
        borderRadius: "14px",
        cursor: "pointer",
        border: active
          ? "2px solid #38bdf8"
          : "1px solid rgba(255,255,255,0.1)",
        background: active
          ? "rgba(56,189,248,0.12)"
          : "rgba(255,255,255,0.04)",
      }}
    >
      <div style={{ fontSize: "22px" }}>{icon}</div>
      <h3>{title}</h3>
    </motion.div>
  );
}
