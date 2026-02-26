import { useTheme } from "../context/ThemeContext";

function Footer() {
  const { dark } = useTheme();

  return (
    <div
      style={{
        marginTop: "100px",
        padding: "30px 20px",
        textAlign: "center",
        background: dark
          ? "linear-gradient(180deg,#020617,#000)"
          : "linear-gradient(180deg,#f1f5f9,#e5e7eb)",
        borderTop: dark
          ? "1px solid rgba(255,255,255,0.08)"
          : "1px solid rgba(0,0,0,0.08)",
      }}
    >
      <p
        style={{
          fontSize: "15px",
          letterSpacing: "0.6px",
          opacity: 0.85,
        }}
      >
        © 2025 <strong>Ch Nikhil</strong>. All Rights Reserved.
      </p>

      <p
        style={{
          marginTop: "6px",
          fontSize: "13px",
          opacity: 0.6,
        }}
      >
        Built with ❤️ using VisionAI
      </p>
    </div>
  );
}


export default Footer;
