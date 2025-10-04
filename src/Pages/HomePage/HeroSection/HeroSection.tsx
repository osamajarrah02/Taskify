import styles from "./HeroSection.module.css";

export default function HeroSection() {
  const scrollDown = () => {
    const nextSection = document.getElementById("next-section");
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: "smooth" });
    }
  };
  return (
    <section className={styles.hero}>
      <div className={styles.heroContent}>
        <h1 className={styles.title}> 🚀 Taskify </h1>
        <p className={styles.subtitle}>
          Build projects, collaborate with your team, and bring your ideas to
          life.
        </p>
        <a href="/projects" className={styles.heroButton}>
          Get Started
        </a>
      </div>
      <div className={styles.scrollDown} onClick={scrollDown}>
        <span></span>
        <span></span>
        <span></span>
      </div>
    </section>
  );
}
