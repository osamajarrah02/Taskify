import React, { useState } from "react";
import { Layout } from "antd";
import {
  MenuUnfoldOutlined,
  MenuFoldOutlined,
  BulbOutlined,
  BulbFilled,
} from "@ant-design/icons";
import Logo from "../../components/Logo/Logo";
import MenuList from "../../components/Menu/MenuList";
import DashboardHeader from "../../components/DashboardHeaderProps/DashboardHeaderProps";
import { useTheme } from "../../ThemeContext";
import styles from "./SideBar.module.css";

const { Sider, Content } = Layout;

interface SideBarProps {
  children: React.ReactNode;
}

export default function SideBar({ children }: SideBarProps) {
  const [collapsed, setCollapsed] = useState(true);
  const toggleCollapsed = () => setCollapsed(!collapsed);

  const { darkMode, toggleDarkMode } = useTheme();

  return (
    <Layout
      className={darkMode ? styles.darkLayout : ""}
      style={{ minHeight: "100vh" }}
    >
      {/* Sidebar */}
      <Sider
        collapsible
        collapsed={collapsed}
        trigger={null}
        width={250}
        className={`${styles.sidebar} ${darkMode ? styles.darkSidebar : ""}`}
      >
        <div className={styles.logoWrapper}>
          <Logo collapsed={collapsed} />
        </div>

        {/* Menu with darkMode prop */}
        <MenuList collapsed={collapsed} darkMode={darkMode} />

        {/* Dark/Light toggle */}
        <div className={styles.themeToggle} onClick={toggleDarkMode}>
          {darkMode ? (
            <>
              <BulbFilled style={{ color: "#FFD700" }} />{" "}
              {!collapsed && <span>Light Mode</span>}
            </>
          ) : (
            <>
              <BulbOutlined /> {!collapsed && <span>Dark Mode</span>}
            </>
          )}
        </div>

        {/* Collapse arrow */}
        <div className={styles.toggleArrow} onClick={toggleCollapsed}>
          {collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
        </div>
      </Sider>

      {/* Main layout: header + content */}
      <Layout className={darkMode ? styles.darkContent : ""}>
        <DashboardHeader />
        <Content
          style={{
            padding: "1rem",
            backgroundColor: darkMode ? "#1f1f1f" : "#f0f2f5",
          }}
        >
          {children}
        </Content>
      </Layout>
    </Layout>
  );
}
