import React, { useState } from "react";
import { HiOutlineSun, HiOutlineMoon } from "react-icons/hi"; // ✅ correct import
import { Button } from "antd";

const ToggleThemeButton: React.FC = () => {
  const [darkTheme, setDarkTheme] = useState(false);

  const toggleTheme = () => {
    setDarkTheme((prev) => !prev);

    // Optional: apply theme class to body
    document.body.classList.toggle("dark-theme", !darkTheme);
  };

  return (
    <div className="toggleThemeButton">
      <Button onClick={toggleTheme}>
        {darkTheme ? <HiOutlineSun /> : <HiOutlineMoon />}
      </Button>
    </div>
  );
};

export default ToggleThemeButton;
