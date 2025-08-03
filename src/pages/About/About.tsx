import React from "react";
import { useTheme } from "../../hooks/useTheme";
import styles from "./About.module.css";

const About: React.FC = () => {
  const { currentTheme } = useTheme();

  const technologies = [
    {
      icon: "⚛️",
      name: "React",
      description: "Modern UI library with hooks",
    },
    {
      icon: "📘",
      name: "TypeScript",
      description: "Type-safe development",
    },
    {
      icon: "⚡",
      name: "Vite",
      description: "Fast build tool",
    },
    {
      icon: "🎨",
      name: "CSS Modules",
      description: "Scoped styling",
    },
    {
      icon: "🔄",
      name: "Context API",
      description: "State management",
    },
    {
      icon: "🌐",
      name: "React Router",
      description: "Client-side routing",
    },
  ];

  const themes = [
    {
      name: "Theme 1 - Minimalist",
      features: [
        "Light background",
        "Sans-serif fonts (Inter)",
        "Default layout",
        "Clean and simple",
        "Professional appearance",
      ],
    },
    {
      name: "Theme 2 - Dark Sidebar",
      features: [
        "Dark background",
        "Serif fonts (Playfair Display)",
        "Sidebar layout",
        "Elegant and sophisticated",
        "Enhanced navigation",
      ],
    },
    {
      name: "Theme 3 - Colorful Cards",
      features: [
        "Colorful background",
        "Playful fonts (Pacifico)",
        "Grid-based layout",
        "Fun and vibrant",
        "Card-based design",
      ],
    },
  ];

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>About This Project</h1>

      <div className={styles.content}>
        <p>
          This Multi-Theme Switcher application demonstrates advanced React
          development techniques with dynamic theming capabilities. Built as a
          technical assessment, it showcases modern web development practices
          and responsive design principles.
        </p>
      </div>

      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>Project Overview</h2>
        <div className={styles.content}>
          <p>
            The application features three distinct themes that don't just
            change colors, but completely transform the layout, typography,
            spacing, and overall user experience. Each theme represents a
            different design philosophy and use case.
          </p>
          <p>
            <strong>Current Theme:</strong> {currentTheme.name}
            <br />
            <strong>Layout Type:</strong> {currentTheme.layout}
            <br />
            <strong>Primary Font:</strong>{" "}
            {currentTheme.fonts.primary.split(",")[0].replace(/"/g, "")}
            <br />
            <strong>Animation Duration:</strong>{" "}
            {currentTheme.animation.duration}
          </p>
        </div>
      </div>

      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>Technology Stack</h2>
        <div className={styles.techStack}>
          {technologies.map((tech, index) => (
            <div key={index} className={styles.tech}>
              <span className={styles.techIcon}>{tech.icon}</span>
              <div className={styles.techName}>{tech.name}</div>
              <div className={styles.techDescription}>{tech.description}</div>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>Theme Comparison</h2>
        <div className={styles.themeComparison}>
          {themes.map((theme, index) => (
            <div key={index} className={styles.themeCard}>
              <h3 className={styles.themeTitle}>{theme.name}</h3>
              <ul className={styles.themeFeatures}>
                {theme.features.map((feature, featureIndex) => (
                  <li key={featureIndex}>{feature}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>Key Features</h2>
        <div className={styles.content}>
          <ul>
            <li>
              <strong>Theme Persistence:</strong> Your theme choice is saved in
              localStorage
            </li>
            <li>
              <strong>Responsive Design:</strong> Works seamlessly on all device
              sizes
            </li>
            <li>
              <strong>API Integration:</strong> Real-time data from Fake Store
              API
            </li>
            <li>
              <strong>Type Safety:</strong> Full TypeScript implementation
            </li>
            <li>
              <strong>Performance:</strong> Optimized with lazy loading and
              error boundaries
            </li>
            <li>
              <strong>Security:</strong> Input sanitization and secure API
              handling
            </li>
            <li>
              <strong>Accessibility:</strong> ARIA labels and keyboard
              navigation
            </li>
            <li>
              <strong>SEO Ready:</strong> Semantic HTML and proper meta tags
            </li>
          </ul>
        </div>
      </div>

      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>Developer Information</h2>
        <div className={styles.content}>
          <p>
            <strong>Developer:</strong> Yash Golani
            <br />
            <strong>Project Type:</strong> Technical Assessment
            <br />
            <strong>Submission Date:</strong> August 2025
            <br />
            <strong>Framework:</strong> React with TypeScript
            <br />
            <strong>Build Tool:</strong> Vite
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
