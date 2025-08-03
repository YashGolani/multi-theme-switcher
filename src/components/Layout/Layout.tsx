import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useTheme } from "../../hooks/useTheme";
import Header from "../Header/Header";
import styles from "./Layout.module.css";

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { currentTheme, isTransitioning } = useTheme();
  const location = useLocation();

  const renderContent = () => {
    switch (currentTheme.layout) {
      case "sidebar":
        return (
          <div className={styles.sidebar}>
            <nav className={styles.sidebarNav}>
              <Link
                to="/"
                className={`${styles.sidebarNavItem} ${
                  location.pathname === "/" ? styles.active : ""
                }`}
              >
                🏠 Home
              </Link>
              <Link
                to="/about"
                className={`${styles.sidebarNavItem} ${
                  location.pathname === "/about" ? styles.active : ""
                }`}
              >
                ℹ️ About
              </Link>
              <Link
                to="/contact"
                className={`${styles.sidebarNavItem} ${
                  location.pathname === "/contact" ? styles.active : ""
                }`}
              >
                📧 Contact
              </Link>
              <div
                style={{
                  marginTop: "var(--spacing-lg)",
                  padding: "var(--spacing-sm)",
                  background: "var(--color-background)",
                  borderRadius: "8px",
                }}
              >
                <h4
                  style={{
                    margin: "0 0 var(--spacing-xs) 0",
                    color: "var(--color-primary)",
                  }}
                >
                  Navigation
                </h4>
                <p
                  style={{
                    margin: 0,
                    fontSize: "0.85rem",
                    color: "var(--color-textSecondary)",
                  }}
                >
                  Use the sidebar to navigate between pages in this elegant dark
                  theme.
                </p>
              </div>
            </nav>
            <div className={styles.sidebarContent}>{children}</div>
          </div>
        );

      case "grid":
        return <div className={styles.grid}>{children}</div>;

      default:
        return <div className={styles.default}>{children}</div>;
    }
  };

  return (
    <div className={styles.layout}>
      <Header />
      <main className={styles.content}>{renderContent()}</main>

      {isTransitioning && (
        <div className={styles.loadingOverlay}>
          <div className={styles.loadingSpinner} />
        </div>
      )}
    </div>
  );
};

export default Layout;
