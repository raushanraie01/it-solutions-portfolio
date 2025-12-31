import React, { useContext } from "react";
import ThemeContext from "../store/theme";

function Button({ children, navigate }) {
  const { toggleTheme } = useContext(ThemeContext);
  function handleClick() {
    if (!navigate) toggleTheme();
  }
  return (
    <div>
      <button
        onClick={navigate ? () => navigate("contact") : handleClick}
        className="px-5 py-2   text-blue-100 bg-blue-800
               rounded-md hover:bg-blue-600 hover:text-white transition outline-none focus:outline-none"
      >
        {children}
      </button>
    </div>
  );
}

export default Button;
