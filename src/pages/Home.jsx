import { motion } from "framer-motion";
import { useTheme } from "../context/ThemeContext";

function Home() {
  const { dark } = useTheme();

  const glassCard = {
    background: dark
      ? "rgba(255,255,255,0.06)"
      : "rgba(255,255,255,0.85)",
    backdropFilter: "blur(14px)",
    borderRadius: "18px",
    padding: "24px",
    boxShadow: dark
      ? "0 25px 60px rgba(0,0,0,0.45)"
      : "0 15px 40px rgba(0,0,0,0.15)",
    border: dark
      ? "1px solid rgba(255,255,255,0.08)"
      : "1px solid rgba(0,0,0,0.05)",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
    >
      {/* HERO */}
      <h1 style={{ fontSize: "38px", fontWeight: 800 }}>
        AI-Powered Video Analysis & Interpretation
      </h1>

      <p style={{ maxWidth: "720px", opacity: 0.8 }}>
        Real-time AI-based video intelligence for surveillance, sports,
        traffic monitoring, and anomaly detection.
      </p>

      {/* PRIMARY ACTIONS */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))",
          gap: "24px",
          marginTop: "40px",
        }}
      >
        {[
          { title: "Upload Video", desc: "Analyze recorded footage" },
          { title: "Live Webcam", desc: "Real-time monitoring" },
          { title: "URL Analysis", desc: "Analyze videos from URL" },
        ].map((item, i) => (
          <motion.div
            key={i}
            whileHover={{ rotateX: 6, rotateY: -6, scale: 1.04 }}
            transition={{ type: "spring", stiffness: 120 }}
            style={glassCard}
          >
            <h3>{item.title}</h3>
            <p style={{ opacity: 0.75 }}>{item.desc}</p>
          </motion.div>
        ))}
      </div>

      {/* FEATURES */}
      <h2 style={{ marginTop: "70px" }}>What VisionAI Does</h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))",
          gap: "22px",
          marginTop: "30px",
        }}
      >
        {[
          "Object Detection",
          "Activity Recognition",
          "Scene Understanding",
          "Anomaly Detection",
          "Motion Tracking",
          "AI-Generated Insights",
        ].map((feature, i) => (
          <motion.div
            key={i}
            whileHover={{ y: -8 }}
            transition={{ duration: 0.3 }}
            style={glassCard}
          >
            <strong>{feature}</strong>
            <p style={{ fontSize: "14px", opacity: 0.7, marginTop: "6px" }}>
              Powered by advanced computer vision models.
            </p>
          </motion.div>
        ))}
      </div>

      {/* HOW IT WORKS */}
      <h2 style={{ marginTop: "80px" }}>How It Works</h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))",
          gap: "26px",
          marginTop: "30px",
        }}
      >
        {[
          {
            step: "01",
            title: "Input Video",
            desc: "Upload video, webcam, or URL",
          },
          {
            step: "02",
            title: "AI Processing",
            desc: "Models analyze frames in real-time",
          },
          {
            step: "03",
            title: "Insights",
            desc: "Get detections, alerts, and summaries",
          },
        ].map((item, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.05 }}
            style={{
              ...glassCard,
              position: "relative",
            }}
          >
            <span
              style={{
                position: "absolute",
                top: "16px",
                right: "20px",
                fontSize: "22px",
                opacity: 0.2,
              }}
            >
              {item.step}
            </span>
            <h3>{item.title}</h3>
            <p style={{ opacity: 0.75 }}>{item.desc}</p>
          </motion.div>
        ))}
      </div>

      {/* CTA */}
      <motion.div
        whileHover={{ scale: 1.03 }}
        style={{
          marginTop: "90px",
          padding: "50px",
          borderRadius: "22px",
          textAlign: "center",
          background: dark
            ? "linear-gradient(135deg,#1e293b,#020617)"
            : "linear-gradient(135deg,#e0f2fe,#f8fafc)",
        }}
      >
        <h2>Start Analyzing Smarter with VisionAI</h2>
        <p style={{ opacity: 0.8 }}>
          Powerful video intelligence at your fingertips.
        </p>
      </motion.div>
    </motion.div>
  );
}

export default Home;
