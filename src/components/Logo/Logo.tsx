import React from "react";
import styles from "./Logo.module.css";
import { useTheme } from "../../ThemeContext";

interface LogoProps {
  collapsed?: boolean;
}

const Logo: React.FC<LogoProps> = ({ collapsed = false }) => {
  const { darkMode } = useTheme();

  return (
    <div className={`${styles.logo} ${darkMode ? styles.dark : ""}`}>
      {!collapsed && (
        <span
          className={`${styles.logoText} ${darkMode ? styles.darkText : ""}`}
        >
          Taskify
        </span>
      )}
    </div>
  );
};

export default Logo;
