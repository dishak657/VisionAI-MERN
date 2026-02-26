import { useEffect, useState } from "react";
import "./LiveWebcam.css";

export default function History() {
  const [historyData, setHistoryData] = useState([]);
  const [loading, setLoading] = useState(true);

  const [sourceFilter, setSourceFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  /* ✅ FETCH REAL BACKEND HISTORY */
  useEffect(() => {
    fetch("http://localhost:4000/api/analysis/history")
      .then((res) => res.json())
      .then((data) => {
        setHistoryData(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(() => {
        setHistoryData([]);
        setLoading(false);
      });
  }, []);

  /* ✅ MAP BACKEND → UI FORMAT */
  const mappedHistory = historyData.map((item, index) => ({
    id: item._id || index,
    source: item.source === "URL" ? "Video URL" : "Uploaded Video",
    category:
      item.options?.object
        ? "Surveillance"
        : item.options?.activity
        ? "Sports Analysis"
        : item.options?.scene
        ? "Scene Understanding"
        : "Traffic Management",
    activity:
      item.options?.object
        ? "Object Detection"
        : item.options?.activity
        ? "Activity Recognition"
        : item.options?.scene
        ? "Scene Description"
        : "Anomaly Detection",
    time: new Date(item.createdAt).toLocaleString(),
    status: item.status || "Completed",
  }));

  /* ✅ FILTER LOGIC */
  const filteredData = mappedHistory.filter((item) => {
    return (
      (sourceFilter === "All" || item.source === sourceFilter) &&
      (categoryFilter === "All" || item.category === categoryFilter) &&
      (statusFilter === "All" || item.status === statusFilter)
    );
  });

  const resetFilters = () => {
    setSourceFilter("All");
    setCategoryFilter("All");
    setStatusFilter("All");
  };

  if (loading) {
    return <p style={{ opacity: 0.7 }}>Loading history...</p>;
  }

  return (
    <div className="live-container">
      {/* HEADER */}
      <div className="header">
        <h1>📜 Analysis History</h1>
        <p>
          Log of video analytics performed across surveillance, sports, and
          traffic domains
        </p>
      </div>

      {/* SUMMARY CARDS */}
      <div className="history-summary">
        <div className="summary-card">
          <h3>📊 Total Analyses</h3>
          <p>{mappedHistory.length}</p>
        </div>
        <div className="summary-card">
          <h3>🎥 Uploaded Videos</h3>
          <p>{mappedHistory.filter(h => h.source === "Uploaded Video").length}</p>
        </div>
        <div className="summary-card">
          <h3>🔗 Video URLs</h3>
          <p>{mappedHistory.filter(h => h.source === "Video URL").length}</p>
        </div>
        <div className="summary-card">
          <h3>⏳ Pending</h3>
          <p>{mappedHistory.filter(h => h.status === "Pending").length}</p>
        </div>
      </div>

      {/* FILTERS */}
      <div className="history-controls">
        <select value={sourceFilter} onChange={(e) => setSourceFilter(e.target.value)}>
          <option>All</option>
          <option>Uploaded Video</option>
          <option>Video URL</option>
        </select>

        <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
          <option>All</option>
          <option>Surveillance</option>
          <option>Sports Analysis</option>
          <option>Scene Understanding</option>
          <option>Traffic Management</option>
        </select>

        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option>All</option>
          <option>Completed</option>
          <option>Pending</option>
        </select>

        <button className="btn" onClick={resetFilters}>🔄 Reset</button>
      </div>

      <p className="history-count">
        Total Records: <b>{filteredData.length}</b>
      </p>

      {/* TABLE */}
      {filteredData.length > 0 ? (
        <div className="history-table">
          <table>
            <thead>
              <tr>
                <th>Source</th>
                <th>Category</th>
                <th>Activity</th>
                <th>Date & Time</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.map((item) => (
                <tr key={item.id}>
                  <td>{item.source}</td>
                  <td>{item.category}</td>
                  <td>{item.activity}</td>
                  <td>{item.time}</td>
                  <td>
                    <span className={`status ${item.status === "Completed" ? "done" : "pending"}`}>
                      {item.status}
                    </span>
                  </td>
                  <td>
                    <button className="btn small">View</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p>📭 No history records available.</p>
      )}

      <p className="privacy-note">
        🔐 History data is securely managed and accessible only to authorized users.
      </p>
    </div>
  );
}
