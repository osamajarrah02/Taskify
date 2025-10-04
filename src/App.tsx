import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
  Navigate,
} from "react-router-dom";

import Home from "./Pages/HomePage/HomePage";
import Register from "./Pages/RegisterPage/Register";
import Login from "./Pages/LoginPage/Login";
import ProjectsPage from "./Pages/ProjectPage/ProjectPage";
import CreateProject from "./Pages/ProjectPage/CreateProject/CreateProject";
import ProjectDetail from "./Pages/ProjectPage/ProjectDetail/ProjectDetail";
import TasksPage from "./Pages/ProjectPage/TasksPage/TasksPage";

import SideBarWrapper from "./Layout/SideBar/Sidebar";
import Layout from "./components/Layout/Layout";
import { ThemeProvider } from "./ThemeContext";
import TeamsPage from "./Pages/ProjectPage/TeamsPage/TeamsPage";

function AppWrapper() {
  const location = useLocation();

  // Pages without layout (login/register)
  const hideLayoutPages = ["/login", "/register"];

  // Pages with sidebar (project, create, project details)
  const sideBarPagesPrefixes = ["/project", "/create"];

  const isHideLayout = hideLayoutPages.includes(location.pathname);
  const isSideBar = sideBarPagesPrefixes.some((prefix) =>
    location.pathname.startsWith(prefix)
  );

  return (
    <>
      {isHideLayout ? (
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      ) : isSideBar ? (
        <SideBarWrapper>
          <Routes>
            <Route path="/project" element={<ProjectsPage />} />
            <Route path="/project/:projectId" element={<ProjectDetail />} />
            <Route path="/create" element={<CreateProject />} />
            <Route
              path="/project/:projectId/board/:boardId/tasks"
              element={<TasksPage />}
            />
            <Route path="/project/:projectId/teams" element={<TeamsPage />} />
            <Route path="*" element={<Navigate to="/project" replace />} />
          </Routes>
        </SideBarWrapper>
      ) : (
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/home" element={<Home />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      )}
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <Router>
        <AppWrapper />
      </Router>
    </ThemeProvider>
  );
}
