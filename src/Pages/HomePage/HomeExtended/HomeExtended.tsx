// src/pages/HomeExtended.tsx
import { useEffect, useState, useRef } from "react";
import api from "../../../Api/Axios/axios";
import styles from "./HomeExtended.module.css";
import CountUp from "react-countup";
import video from "../../../assets/TaskifyVideo.mp4";

type Stats = {
  users: number;
  projects: number;
  tasks: number;
  teams: number;
  rating: number;
};

const LEFT_BUTTONS = [
  { key: "users", label: "Users" },
  { key: "projects", label: "Projects" },
  { key: "tasks", label: "Tasks" },
  { key: "teams", label: "Teams" },
  { key: "activity", label: "Recent Activity" },
];

export default function HomeExtended() {
  const [active, setActive] = useState<string>("users");
  const [stats, setStats] = useState<Stats>({
    users: 0,
    projects: 0,
    tasks: 0,
    teams: 0,
    rating: 0,
  });
  const [loadingStats, setLoadingStats] = useState(false);
  const [activityItems, setActivityItems] = useState<string[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const modalVideoRef = useRef<HTMLVideoElement | null>(null);

  // Fetch stats from API
  const fetchAllStats = async () => {
    setLoadingStats(true);
    try {
      const res = await api.get("/stats"); // make sure this matches your backend route
      const data = res.data;
      setStats({
        users: data.users ?? 0,
        projects: data.projects ?? 0,
        tasks: data.tasks ?? 0,
        teams: data.teams ?? 0,
        rating: data.rating ?? 0,
      });
    } catch (err) {
      console.error("Failed to fetch stats", err);
      setStats({ users: 0, projects: 0, tasks: 0, teams: 0, rating: 4.6 });
    } finally {
      setLoadingStats(false);
    }
  };

  // Fetch recent activity
  const fetchActivity = async () => {
    try {
      const res = await api.get("/activity/recent");
      setActivityItems(res.data?.items ?? res.data ?? []);
    } catch {
      setActivityItems([
        "User Ahmed created project 'Redesign' • 2h ago",
        "User Lina commented on 'Marketing Plan' • 5h ago",
        "New team 'Design' created • 1d ago",
      ]);
    }
  };

  useEffect(() => {
    fetchAllStats();
    const interval = setInterval(() => {
      fetchAllStats();
    }, 10000); // every 10 seconds
    return () => clearInterval(interval);
  }, []);

  // Video modal controls
  const openModal = () => {
    setModalOpen(true);
    setTimeout(() => modalVideoRef.current?.play().catch(() => {}), 50);
  };
  const closeModal = () => {
    modalVideoRef.current?.pause();
    setModalOpen(false);
  };

  // Left content for active tab
  const LeftContent = () => {
    switch (active) {
      case "users":
        return (
          <div className={styles.leftContentInner}>
            <h3>Users</h3>
            <p className={styles.bigNumber}>
              {loadingStats ? (
                "..."
              ) : (
                <CountUp end={stats.users} duration={1.5} />
              )}
            </p>
            <p>Active users, growth charts, and recent signups.</p>
            <div className={styles.leftButtons}>
              <button onClick={() => alert("Show latest users list")}>
                Latest Users
              </button>
              <button onClick={() => alert("Filter: Active last 7 days")}>
                Active (7d)
              </button>
              <button onClick={() => alert("Export users CSV")}>Export</button>
            </div>
            <div className={styles.longText}>
              <p>Recent signups and trends. Scroll down to see more details.</p>
            </div>
          </div>
        );
      case "projects":
        return (
          <div className={styles.leftContentInner}>
            <h3>Projects</h3>
            <p className={styles.bigNumber}>
              {loadingStats ? (
                "..."
              ) : (
                <CountUp end={stats.projects} duration={1.5} />
              )}
            </p>
            <p>
              All public and private projects, recent activity and top
              contributors.
            </p>
            <div className={styles.leftButtons}>
              <button onClick={() => alert("Show recent projects")}>
                Recent Projects
              </button>
              <button onClick={() => alert("Top contributors")}>
                Top Contributors
              </button>
              <button onClick={() => alert("Create new project")}>
                Create Project
              </button>
            </div>
          </div>
        );
      case "tasks":
        return (
          <div className={styles.leftContentInner}>
            <h3>Tasks</h3>
            <p className={styles.bigNumber}>
              {loadingStats ? (
                "..."
              ) : (
                <CountUp end={stats.tasks} duration={1.5} />
              )}
            </p>
            <p>Open tasks, completed tasks, overdue tasks and assignments.</p>
            <div className={styles.leftButtons}>
              <button onClick={() => alert("Show overdue tasks")}>
                Overdue
              </button>
              <button onClick={() => alert("Show completed tasks")}>
                Completed
              </button>
              <button onClick={() => alert("Assign task")}>Assign</button>
            </div>
          </div>
        );
      case "teams":
        return (
          <div className={styles.leftContentInner}>
            <h3>Teams</h3>
            <p className={styles.bigNumber}>
              {loadingStats ? (
                "..."
              ) : (
                <CountUp end={stats.teams} duration={1.5} />
              )}
            </p>
            <p>Team structures, members, roles and permissions.</p>
            <div className={styles.leftButtons}>
              <button onClick={() => alert("Open Team: Design")}>Design</button>
              <button onClick={() => alert("Open Team: Dev")}>Dev</button>
              <button onClick={() => alert("Create Team")}>Create Team</button>
            </div>
          </div>
        );
      case "activity":
        return (
          <div className={styles.leftContentInner}>
            <h3>Recent Activity</h3>
            <ul className={styles.activityList}>
              {activityItems.length === 0 ? (
                <li>Loading...</li>
              ) : (
                activityItems.map((it, i) => <li key={i}>{it}</li>)
              )}
            </ul>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <section className={styles.featureSection}>
      <div className={styles.container}>
        {/* Left big card */}
        <aside className={styles.leftBig}>
          <div className={styles.leftHeader}>
            <h2>Explore</h2>
            <div className={styles.pills}>
              {LEFT_BUTTONS.map((b) => (
                <button
                  key={b.key}
                  className={`${styles.pill} ${
                    active === b.key ? styles.activePill : ""
                  }`}
                  onClick={() => setActive(b.key)}
                >
                  {b.label}
                </button>
              ))}
            </div>
          </div>
          <div className={styles.leftScrollable}>
            <LeftContent />
          </div>
        </aside>

        {/* Right column */}
        <div className={styles.rightCol}>
          {/* Card 1: overview */}
          <div className={styles.card}>
            <h3 className={styles.cardTitle}>
              {active === "users"
                ? "Users Overview"
                : active === "projects"
                ? "Projects Overview"
                : active === "tasks"
                ? "Tasks Overview"
                : active === "teams"
                ? "Teams Overview"
                : "Recent Activity Overview"}
            </h3>
            <div className={styles.cardBody}>
              <p className={styles.statNumber}>
                {loadingStats
                  ? "..."
                  : active === "users"
                  ? `${stats.users} users`
                  : active === "projects"
                  ? `${stats.projects} projects`
                  : active === "tasks"
                  ? `${stats.tasks} tasks`
                  : active === "teams"
                  ? `${stats.teams} teams`
                  : `${activityItems.length} events`}
              </p>
              <p className={styles.cardText}>
                {active === "users"
                  ? "Total registered users and growth."
                  : active === "projects"
                  ? "Total projects hosted on Taskify."
                  : active === "tasks"
                  ? "Open & completed tasks across projects."
                  : active === "teams"
                  ? "Teams collaborating in the workspace."
                  : "A snapshot of recent activity."}
              </p>
            </div>
          </div>

          {/* Card 2: rating */}
          <div className={styles.card}>
            <h3 className={styles.cardTitle}>User Rating</h3>
            <div className={styles.cardBody}>
              <p className={styles.ratingNumber}>{stats.rating.toFixed(1)}/5</p>
              <div className={styles.stars}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg
                    key={i}
                    viewBox="0 0 24 24"
                    className={
                      i < Math.round(stats.rating)
                        ? styles.starOn
                        : styles.starOff
                    }
                  >
                    <path d="M12 .587l3.668 7.431L23.6 9.75l-5.7 5.56L19.336 24 12 19.897 4.664 24 6.1 15.31 0.4 9.75l7.932-1.732z" />
                  </svg>
                ))}
              </div>
              <p className={styles.cardText}>
                Average rating from users and feedback.
              </p>
            </div>
          </div>

          {/* Card 3: video */}
          <div className={`${styles.card} ${styles.videoCard}`}>
            <h3 className={styles.cardTitle}>Watch: How to Create a Project</h3>
            <div className={styles.cardBody}>
              <video
                ref={videoRef}
                className={styles.smallVideo}
                src={video}
                muted
                autoPlay
                loop
                playsInline
                onClick={openModal}
              />
              <p className={styles.cardText}>
                Click the video to watch in a larger popup.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Modal video */}
      {modalOpen && (
        <div
          className={styles.modalOverlay}
          onClick={(e) => e.target === e.currentTarget && closeModal()}
        >
          <div className={styles.modal}>
            <button className={styles.modalClose} onClick={closeModal}>
              ✕
            </button>
            <video
              ref={modalVideoRef}
              src={video}
              controls
              autoPlay
              loop
              className={styles.modalVideo}
            />
          </div>
        </div>
      )}
    </section>
  );
}
