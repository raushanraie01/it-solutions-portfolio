import React, { useState } from "react";
import ThemeContext from "../store/theme";
function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(true);
  function toggleTheme() {
    setTheme((prev) => !prev);
  }
  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export default ThemeProvider;
