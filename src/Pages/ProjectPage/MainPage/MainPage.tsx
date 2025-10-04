import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./MainPage.css";
import { getProjects } from "../../../Api/Project/project";

interface Project {
  id: number;
  name: string;
  description?: string;
}

export default function MainPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const data = await getProjects();
        setProjects(data);
      } catch (error) {
        console.error("Failed to fetch projects", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, []);

  const openProject = (projectId: number) => {
    navigate(`/project/${projectId}`);
  };

  return (
    <div className="mainPage">
      {/* My Projects */}
      <section className="projects">
        <h1>My Projects</h1>
        {loading ? (
          <p>Loading projects...</p>
        ) : (
          <div className="cardGrid">
            {projects.map((project) => (
              <div
                key={project.id}
                className="card clickable"
                onClick={() => openProject(project.id)}
              >
                <h3>{project.name}</h3>
                <p>{project.description || "No description available."}</p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* My Team */}
      <section className="team">
        <h1>My Team</h1>
        <div className="teamRow">
          <div className="teamCard">Alice</div>
          <div className="teamCard">Bob</div>
          <div className="teamCard">Charlie</div>
          <div className="teamCard">Diana</div>
        </div>
      </section>

      {/* My Codes */}
      <section className="codes">
        <h1>My Codes</h1>
        <div className="codesColumn">
          <div className="codeCard">Code Snippet 1</div>
          <div className="codeCard">Code Snippet 2</div>
          <div className="codeCard">Code Snippet 3</div>
        </div>
      </section>

      {/* Other Projects */}
      <section className="projects">
        <h1>Other Projects</h1>
        <div className="cardGrid">
          <div className="card">Other Project 1</div>
          <div className="card">Other Project 2</div>
          <div className="card">Other Project 3</div>
          <div className="card">Other Project 4</div>
        </div>
      </section>
    </div>
  );
}
