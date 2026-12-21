import React, { useContext } from "react";
import ThemeContext from "../store/theme";

function Button({ children, navigate, className = "", ariaLabel }) {
  const { toggleTheme } = useContext(ThemeContext);

  function handleClick() {
    if (!navigate) toggleTheme();
  }

  if (navigate) {
    return (
      <button
        onClick={() => navigate("contact")}
        aria-label={ariaLabel}
        className={`inline-flex items-center justify-center gap-2 font-mono text-xs font-medium uppercase tracking-wider px-4 py-2 rounded-md border border-[var(--accent-border)] text-[var(--accent)] bg-transparent hover:bg-[var(--accent-soft)] transition-colors duration-200 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${className}`}
      >
        {children}
      </button>
    );
  }

  return (
    <button
      onClick={handleClick}
      aria-label={ariaLabel || "Toggle theme"}
      className={`inline-flex items-center justify-center w-9 h-9 rounded-md border border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] hover:text-[var(--accent)] hover:border-[var(--accent-border)] transition-colors duration-200 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${className}`}
    >
      {children}
    </button>
  );
}

export default Button;
