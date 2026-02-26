import { createContext, useContext, useState } from "react";

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [dark, setDark] = useState(true);

  return (
    <ThemeContext.Provider value={{ dark, setDark }}>
      <div
        style={{
          minHeight: "100vh",
          background: dark
            ? "linear-gradient(180deg,#020617,#0f172a)"
            : "#f8fafc",
          color: dark ? "white" : "#020617",
          transition: "0.3s",
        }}
      >
        {children}
      </div>
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);