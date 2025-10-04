import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  FiMenu,
  FiX,
  FiSearch,
  FiBell,
  FiUser,
  FiMoon,
  FiSun,
} from "react-icons/fi";
import { useTheme } from "../../ThemeContext";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const userMenuRef = useRef<HTMLDivElement | null>(null);

  const { darkMode, toggleDarkMode } = useTheme();

  // Scroll detection
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);

    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Click outside to close user dropdown
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        userMenuRef.current &&
        !userMenuRef.current.contains(e.target as Node)
      ) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    setUserMenuOpen(false);
    setMobileOpen(false);
  };

  return (
    <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ""}`}>
      <div className={styles.navContainer}>
        {/* Logo */}
        <Link to="/" className={styles.logo}>
          Taskify
        </Link>

        {/* Desktop & Mobile Links */}
        <ul className={`${styles.navLinks} ${mobileOpen ? styles.open : ""}`}>
          <li>
            <Link to="/" onClick={() => setMobileOpen(false)}>
              Home
            </Link>
          </li>
          <li>
            <Link to="/project" onClick={() => setMobileOpen(false)}>
              Projects
            </Link>
          </li>
          <li>
            <Link to="/about" onClick={() => setMobileOpen(false)}>
              About
            </Link>
          </li>
          <li>
            <Link to="/contact" onClick={() => setMobileOpen(false)}>
              Contact
            </Link>
          </li>

          {/* Mobile only links */}
          <li className={styles.mobileOnly}>
            <div className={styles.searchBox}>
              <FiSearch />
              <input type="text" placeholder="Search..." />
            </div>
          </li>
          <li className={styles.mobileOnly}>
            <button className={styles.iconBtn}>
              <FiBell />
            </button>
          </li>
          <li className={styles.mobileOnly}>
            <button className={styles.iconBtn} onClick={toggleDarkMode}>
              {darkMode ? <FiSun /> : <FiMoon />}
            </button>
          </li>
          <li className={styles.mobileOnly}>
            {isLoggedIn ? (
              <button onClick={handleLogout} className={styles.dropdownBtn}>
                Logout
              </button>
            ) : (
              <>
                <Link to="/register" onClick={() => setMobileOpen(false)}>
                  Register
                </Link>
                <Link to="/login" onClick={() => setMobileOpen(false)}>
                  Login
                </Link>
              </>
            )}
          </li>
        </ul>

        {/* Desktop icons */}
        <div className={styles.icons}>
          <button className={styles.iconBtn}>
            <FiBell />
          </button>
          <button className={styles.iconBtn} onClick={toggleDarkMode}>
            {darkMode ? <FiSun /> : <FiMoon />}
          </button>

          {/* User menu */}
          <div className={styles.userMenu} ref={userMenuRef}>
            <button
              className={styles.iconBtn}
              onClick={() => setUserMenuOpen((prev) => !prev)}
            >
              <FiUser />
            </button>
            {userMenuOpen && (
              <div className={styles.dropdown}>
                {isLoggedIn ? (
                  <button onClick={handleLogout} className={styles.dropdownBtn}>
                    Logout
                  </button>
                ) : (
                  <>
                    <Link to="/register" onClick={() => setUserMenuOpen(false)}>
                      Register
                    </Link>
                    <Link to="/login" onClick={() => setUserMenuOpen(false)}>
                      Login
                    </Link>
                  </>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Hamburger for mobile */}
        <button
          className={styles.hamburger}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>
    </nav>
  );
}
