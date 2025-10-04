import React from "react";
import { Layout } from "antd";
import styles from "./DashboardHeader.module.css";
import { useTheme } from "../../ThemeContext";

const { Header: AntHeader } = Layout;

interface DashboardHeaderProps {
  children?: React.ReactNode; // optional content inside header
}

const DashboardHeader: React.FC<DashboardHeaderProps> = ({ children }) => {
  const { darkMode } = useTheme(); // get dark mode from context

  return (
    <AntHeader className={`${styles.header} ${darkMode ? styles.dark : ""}`}>
      {children}
    </AntHeader>
  );
};

export default DashboardHeader;
