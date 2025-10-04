import React from "react";
import { Link } from "react-router-dom";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContainer}>
        {/* Logo + Short About */}
        <div>
          <div className={styles.logo}>Taskify</div>
          <p>
            Taskify helps teams stay productive and organized. Manage projects,
            tasks, and workflows with ease.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className={styles.sectionTitle}>Quick Links</h4>
          <div className={styles.links}>
            <Link to="/about">About Us</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/terms">Terms of Service</Link>
          </div>
        </div>

        {/* Resources */}
        <div>
          <h4 className={styles.sectionTitle}>Resources</h4>
          <div className={styles.links}>
            <Link to="/docs">Documentation</Link>
            <Link to="/blog">Blog</Link>
            <Link to="/support">Support</Link>
            <Link to="/faq">FAQ</Link>
          </div>
        </div>

        {/* Newsletter */}
        <div>
          <h4 className={styles.sectionTitle}>Stay Updated</h4>
          <div className={styles.newsletter}>
            <input type="email" placeholder="Enter your email" />
            <button>Subscribe</button>
          </div>
        </div>
      </div>

      <p className={styles.copy}>
        &copy; {new Date().getFullYear()} Taskify. All rights reserved.
      </p>
    </footer>
  );
}
