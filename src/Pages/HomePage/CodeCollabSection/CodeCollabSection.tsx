import { useState } from "react";
import styles from "./CodeCollabSection.module.css";

export default function CodeCollabSection() {
  const [hovered, setHovered] = useState(false);

  return (
    <section className={styles.collabSection}>
      <div className={styles.container}>
        <div className={styles.left}>
          <h2 className={styles.title}>Share & Collaborate on Your Code</h2>
          <p className={styles.description}>
            Upload your projects directly to our platform, just like GitHub.
            Your team can view, edit, and save changes in real-time, making
            collaboration seamless and efficient.
          </p>
          <button
            className={`${styles.ctaButton} ${hovered ? styles.hovered : ""}`}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onClick={() => alert("Redirect to upload page")}
          >
            Upload Your Code
          </button>
        </div>

        <div className={styles.right}>
          <div className={styles.codePreview}>
            <pre>
              <code>
                {`function helloWorld() {
            console.log("Hello from your team!");}`}
              </code>
            </pre>
            <div className={styles.highlightBubble}></div>
          </div>
        </div>
      </div>
    </section>
  );
}
