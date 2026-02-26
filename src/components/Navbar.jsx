import { NavLink, useNavigate } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import "./Navbar.css";

export default function Navbar() {
  const { dark, setDark } = useTheme();
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/signin");
  };

  return (
    <nav className={`navbar ${dark ? "dark" : "light"}`}>
      <div className="nav-left">
        <span className="logo">VisionAI</span>
      </div>

      <div className="nav-center">
        <NavLink to="/home">Home</NavLink>
        <NavLink to="/dashboard">Dashboard</NavLink>
        <NavLink to="/upload">Upload</NavLink>
        <NavLink to="/webcam">Live Webcam</NavLink>
        <NavLink to="/url-analysis">URL Analysis</NavLink>
        <NavLink to="/history">History</NavLink>
      </div>

      <div className="nav-right">
        <button className="icon-btn" onClick={() => setDark(!dark)}>
          {dark ? "☀️" : "🌙"}
        </button>

        {user ? (
          <button className="btn ghost" onClick={handleLogout}>
            Logout
          </button>
        ) : (
          <>
            <NavLink to="/signin" className="btn ghost">Sign In</NavLink>
            <NavLink to="/signup" className="btn primary">Sign Up</NavLink>
          </>
        )}
      </div>
    </nav>
  );
}
