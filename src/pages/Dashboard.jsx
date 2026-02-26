import { motion } from "framer-motion";
import { useTheme } from "../context/ThemeContext";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useEffect, useState } from "react";

const pieColors = ["#38bdf8", "#22c55e", "#f97316", "#e11d48"];

function Dashboard() {
  const { dark } = useTheme();

  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  /* ✅ FETCH REAL BACKEND DATA */
  useEffect(() => {
    fetch("http://localhost:4000/api/analysis/history")
      .then((res) => res.json())
      .then((data) => {
        setHistory(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Dashboard fetch error:", err);
        setHistory([]);
        setLoading(false);
      });
  }, []);

  /* ✅ SAFE CALCULATIONS */
  const totalVideos = history.length;

  const totalObjects = history.reduce(
    (sum, h) => sum + (h.options?.object ? 1 : 0),
    0
  );

  const totalAnomalies = history.reduce(
    (sum, h) => sum + (h.options?.anomaly ? 1 : 0),
    0
  );

  const completed = history.length;

  const statsData = [
    { name: "Videos", value: totalVideos },
    { name: "Objects", value: totalObjects },
    { name: "Anomalies", value: totalAnomalies },
    { name: "Completed", value: completed },
  ];

  /* ✅ BAR CHART (Uploads per day) */
  const barData = Object.values(
    history.reduce((acc, item) => {
      const day = new Date(item.createdAt).toLocaleDateString("en-US", {
        weekday: "short",
      });
      acc[day] = acc[day] || { name: day, videos: 0 };
      acc[day].videos += 1;
      return acc;
    }, {})
  );

  /* ✅ LINE CHART (Growth) */
  const lineData = history.map((_, i) => ({
    name: `Step ${i + 1}`,
    detections: i + 1,
  }));

  const cardStyle = {
    background: dark ? "rgba(255,255,255,0.06)" : "white",
    borderRadius: "18px",
    padding: "20px",
    boxShadow: dark
      ? "0 25px 50px rgba(0,0,0,0.45)"
      : "0 15px 40px rgba(0,0,0,0.15)",
  };

  if (loading) {
    return <p style={{ opacity: 0.7 }}>Loading dashboard...</p>;
  }

  return (
    <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
      <h1>Dashboard Overview 📊</h1>
      <p style={{ opacity: 0.7 }}>
        Real-time insights from your video analytics
      </p>

      {/* STATS */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
          gap: "20px",
          marginTop: "30px",
        }}
      >
        {statsData.map((item, i) => (
          <div key={i} style={cardStyle}>
            <p style={{ opacity: 0.7 }}>{item.name}</p>
            <h2 style={{ fontSize: "30px" }}>{item.value}</h2>
          </div>
        ))}
      </div>

      {/* CHARTS */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))",
          gap: "30px",
          marginTop: "60px",
        }}
      >
        {/* BAR */}
        <div style={cardStyle}>
          <h3>Video Uploads</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={barData}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="videos" fill="#38bdf8" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* LINE */}
        <div style={cardStyle}>
          <h3>Detections Growth</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={lineData}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Line
                dataKey="detections"
                stroke="#22c55e"
                strokeWidth={3}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* PIE */}
        <div style={cardStyle}>
          <h3>Analysis Breakdown</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={statsData}
                dataKey="value"
                innerRadius={60}
                outerRadius={90}
              >
                {statsData.map((_, index) => (
                  <Cell key={index} fill={pieColors[index]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </motion.div>
  );
}

export default Dashboard;
