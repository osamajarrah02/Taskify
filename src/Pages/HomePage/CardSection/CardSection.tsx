import styles from "./CardSection.module.css";

export default function CardSection() {
  return (
    <section id="next-section" className={styles.nextSection}>
      <h2 className={styles.sectionTitle}>Why Choose Taskify?</h2>
      <div className={styles.cardContainer}>
        <div className={styles.card}>
          <h3>📂 Manage Projects</h3>
          <p>Organize your tasks, track progress, and stay productive.</p>
        </div>
        <div className={styles.card}>
          <h3>🤝 Team Collaboration</h3>
          <p>Work with your team in real-time and share ideas instantly.</p>
        </div>
        <div className={styles.card}>
          <h3>⚡ Fast & Modern</h3>
          <p>Enjoy a smooth, modern platform designed for speed and ease.</p>
        </div>
      </div>
    </section>
  );
}
