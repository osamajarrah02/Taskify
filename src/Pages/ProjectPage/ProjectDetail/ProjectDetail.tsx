import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import ProjectBoards from "../ProjectBoards/ProjectBoards";

export default function ProjectDetail() {
  const { projectId } = useParams<{ projectId: string }>();

  useEffect(() => {
    if (projectId) {
      // ✅ Save the current projectId for sidebar navigation
      localStorage.setItem("currentProjectId", projectId);
    }
  }, [projectId]);

  return (
    <div className="projectDetailPage p-4">
      <h1 className="text-2xl font-bold mb-4">Project #{projectId}</h1>

      {/* Boards Component */}
      <ProjectBoards />

      {/* Add other sections: team, tasks, codes, etc. */}
    </div>
  );
}
