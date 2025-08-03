import React, { memo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useTheme } from "../../hooks/useTheme";
import { themes } from "../../types/theme";
import type { ThemeKey } from "../../types/theme";
import styles from "./Header.module.css";

const Header: React.FC = memo(() => {
  const { currentThemeKey, setTheme, currentTheme } = useTheme();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleThemeChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const newTheme = event.target.value as ThemeKey;
    setTheme(newTheme);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link to="/" className={styles.logo}>
          MultiTheme
        </Link>

        <nav className={styles.nav}>
          <Link
            to="/"
            className={`${styles.navLink} ${
              isActive("/") ? styles.active : ""
            }`}
          >
            Home
          </Link>
          <Link
            to="/about"
            className={`${styles.navLink} ${
              isActive("/about") ? styles.active : ""
            }`}
          >
            About
          </Link>
          <Link
            to="/contact"
            className={`${styles.navLink} ${
              isActive("/contact") ? styles.active : ""
            }`}
          >
            Contact
          </Link>

          <div className={styles.themeSelector}>
            <select
              value={currentThemeKey}
              onChange={handleThemeChange}
              className={styles.dropdown}
              aria-label="Select theme"
            >
              {Object.entries(themes).map(([key, theme]) => (
                <option key={key} value={key}>
                  {theme.name}
                </option>
              ))}
            </select>
            <span className={styles.dropdownIcon}>▼</span>
          </div>

          {currentTheme.layout === "sidebar" && (
            <button
              className={`${styles.hamburgerButton} ${
                isMobileMenuOpen ? styles.open : ""
              }`}
              onClick={toggleMobileMenu}
              aria-label="Toggle mobile menu"
            >
              <span className={styles.hamburgerLine}></span>
              <span className={styles.hamburgerLine}></span>
              <span className={styles.hamburgerLine}></span>
            </button>
          )}
        </nav>

        {currentTheme.layout === "sidebar" && (
          <div
            className={`${styles.mobileMenu} ${
              isMobileMenuOpen ? styles.open : ""
            }`}
          >
            <Link
              to="/"
              className={`${styles.mobileNavLink} ${
                isActive("/") ? styles.active : ""
              }`}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              🏠 Home
            </Link>
            <Link
              to="/about"
              className={`${styles.mobileNavLink} ${
                isActive("/about") ? styles.active : ""
              }`}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              ℹ️ About
            </Link>
            <Link
              to="/contact"
              className={`${styles.mobileNavLink} ${
                isActive("/contact") ? styles.active : ""
              }`}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              📧 Contact
            </Link>
          </div>
        )}
      </div>
    </header>
  );
});

Header.displayName = "Header";

export default Header;
