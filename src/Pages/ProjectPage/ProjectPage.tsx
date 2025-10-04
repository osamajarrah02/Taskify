import React, { useEffect, useState } from "react";
import { getMyProjects, getOtherProjects } from "../../Api/Project/project";
import "./ProjectsPage.module.css";
import MainPage from "./MainPage/MainPage";

interface Project {
  id: number;
  name: string;
  description?: string;
}

export default function ProjectsPage() {
  const [myProjects, setMyProjects] = useState<Project[]>([]);
  const [otherProjects, setOtherProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const currentUserId = localStorage.getItem("userId");

  useEffect(() => {
    const fetchProjects = async () => {
      if (!currentUserId) {
        setError("User not found. Please log in again.");
        setLoading(false);
        return;
      }

      try {
        const [mine, others] = await Promise.all([
          getMyProjects(currentUserId),
          getOtherProjects(currentUserId),
        ]);
        setMyProjects(mine);
        setOtherProjects(others);
      } catch (err) {
        console.error(err);
        setError("Failed to load projects.");
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, [currentUserId]);

  if (loading) return <p className="text-center">Loading projects...</p>;
  if (error) return <p className="text-center text-red-500">{error}</p>;

  return (
    <>
      <MainPage />

      <div className="p-6">
        {/* 🔹 My Projects Section */}
        <h2 className="text-xl font-bold mb-4">My Projects</h2>
        {myProjects.length === 0 ? (
          <p className="text-gray-500 mb-6">
            You have not created any projects yet.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {myProjects.map((project) => (
              <div key={project.id} className="p-4 bg-white rounded shadow">
                <h3 className="font-semibold text-lg">{project.name}</h3>
                <p className="text-gray-600">
                  {project.description || "No description"}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* 🔹 Other Projects Section */}
        <h2 className="text-xl font-bold mt-8 mb-4">Other Projects</h2>
        {otherProjects.length === 0 ? (
          <p className="text-gray-500">No other projects available.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {otherProjects.map((project) => (
              <div key={project.id} className="p-4 bg-white rounded shadow">
                <h3 className="font-semibold text-lg">{project.name}</h3>
                <p className="text-gray-600">
                  {project.description || "No description"}
                </p>
                <button
                  className="mt-3 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                  onClick={() => handleJoinProject(project.id)}
                >
                  Join Project
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

// 🧠 Join project logic placeholder
const handleJoinProject = (projectId: number) => {
  alert(`Join request sent for project ID: ${projectId}`);
  // TODO: call joinProject API here when integrated
};
