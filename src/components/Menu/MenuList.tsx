import React, { useEffect, useState } from "react";
import { Menu } from "antd";
import {
  DashOutlined,
  EditOutlined,
  FolderAddOutlined,
  HomeOutlined,
  NotificationOutlined,
  PieChartOutlined,
  ProjectOutlined,
  TeamOutlined,
  ToolOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import styles from "./Menu.module.css";

interface MenuListProps {
  collapsed?: boolean;
  darkMode?: boolean;
}

const MenuList: React.FC<MenuListProps> = ({
  collapsed = false,
  darkMode = false,
}) => {
  const navigate = useNavigate();
  const [currentProjectId, setCurrentProjectId] = useState<string | null>(null);

  // Load current projectId from localStorage (set in ProjectDetail)
  useEffect(() => {
    const id = localStorage.getItem("currentProjectId");
    if (id) setCurrentProjectId(id);
  }, []);

  return (
    <Menu
      theme={darkMode ? "dark" : "light"}
      className={`${styles.menubar} ${darkMode ? styles.darkMenu : ""}`}
      mode="inline"
      inlineCollapsed={collapsed}
      onClick={({ key }) => navigate(key)}
    >
      <Menu.Item key="/home" icon={<HomeOutlined />}>
        Home
      </Menu.Item>

      <Menu.Item key="/project" icon={<ProjectOutlined />}>
        Projects
      </Menu.Item>

      {/* ✅ Dynamic Teams Route */}
      <Menu.Item
        key={
          currentProjectId ? `/project/${currentProjectId}/teams` : "/project"
        }
        icon={<TeamOutlined />}
      >
        Team
      </Menu.Item>

      <Menu.Item key="/create" icon={<FolderAddOutlined />}>
        Create
      </Menu.Item>

      <Menu.Item key="/edit" icon={<EditOutlined />}>
        Edit Project
      </Menu.Item>

      <Menu.Item key="/chart" icon={<PieChartOutlined />}>
        Chart
      </Menu.Item>

      <Menu.Item key="/progress" icon={<DashOutlined />}>
        Progress
      </Menu.Item>

      <Menu.Item key="/notification" icon={<NotificationOutlined />}>
        Notification
      </Menu.Item>

      <Menu.Item key="/settings" icon={<ToolOutlined />}>
        Settings
      </Menu.Item>
    </Menu>
  );
};

export default MenuList;
