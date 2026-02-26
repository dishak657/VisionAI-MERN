import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function AnalysisResult() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`http://localhost:4000/api/analysis/result/${id}`)
      .then(res => res.json())
      .then(data => {
        setResult(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  if (loading) {
    return <p style={{ opacity: 0.7 }}>Analyzing video…</p>;
  }

  if (!result) {
    return <p>Failed to load analysis</p>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      style={{ maxWidth: "900px", margin: "0 auto" }}
    >
      <h1>📊 Analysis Result</h1>
      <p style={{ opacity: 0.7 }}>{result.title}</p>

      <div style={{ marginTop: "30px" }}>
        <p>🎥 Objects Detected: <b>{result.objects}</b></p>
        <p>⚠️ Anomalies: <b>{result.anomalies}</b></p>
        <p>🧠 Scene Summary:</p>
        <p style={{ opacity: 0.8 }}>{result.summary}</p>
      </div>

      <button
        style={{
          marginTop: "40px",
          padding: "14px 24px",
          borderRadius: "12px",
          background: "#38bdf8",
          fontWeight: "700",
          cursor: "pointer"
        }}
        onClick={() => navigate("/dashboard")}
      >
        Go to Dashboard →
      </button>
    </motion.div>
  );
}
