import React from "react";
import { useProducts } from "../../hooks/useApi";
import { useTheme } from "../../hooks/useTheme";
import ProductCard from "../../components/ProductCard/ProductCard";
import styles from "./Home.module.css";

const Home: React.FC = () => {
  const { data: products, loading, error } = useProducts(6);
  const { currentTheme } = useTheme();

  const features = [
    {
      icon: "🎨",
      title: "Multiple Themes",
      description:
        "Switch between three distinct themes with different layouts, fonts, and styling approaches.",
    },
    {
      icon: "📱",
      title: "Responsive Design",
      description:
        "Optimized for all devices with smooth transitions and adaptive layouts.",
    },
    {
      icon: "⚡",
      title: "Fast Performance",
      description:
        "Built with React and TypeScript for optimal performance and type safety.",
    },
    {
      icon: "🔄",
      title: "Live API Data",
      description:
        "Real-time product data from Fake Store API with proper error handling.",
    },
  ];

  return (
    <div>
      <section className={styles.hero}>
        <h1 className={styles.title}>Multi-Theme Switcher</h1>
        <p className={styles.subtitle}>
          Experience the power of dynamic theming with our React TypeScript
          application. Switch between themes and watch the entire interface
          transform in real-time.
        </p>
        <button
          className={styles.cta}
          onClick={() => {
            const element = document.getElementById("products");
            element?.scrollIntoView({ behavior: "smooth" });
          }}
        >
          Explore Products
        </button>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Features</h2>
        <div className={styles.features}>
          {features.map((feature, index) => (
            <div key={index} className={styles.feature}>
              <span className={styles.featureIcon}>{feature.icon}</span>
              <h3 className={styles.featureTitle}>{feature.title}</h3>
              <p className={styles.featureDescription}>{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.section} id="products">
        <h2 className={styles.sectionTitle}>Featured Products</h2>

        {loading && (
          <div className={styles.loading}>
            <p>Loading products...</p>
          </div>
        )}

        {error && (
          <div className={styles.error}>
            <p>Failed to load products: {error}</p>
          </div>
        )}

        {products && (
          <div className={styles.productsGrid}>
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>
          Current Theme: {currentTheme.name}
        </h2>
        <p
          style={{
            textAlign: "center",
            color: "var(--color-textSecondary)",
            fontFamily: "var(--font-secondary)",
          }}
        >
          Layout: <strong>{currentTheme.layout}</strong> | Font:{" "}
          <strong>
            {currentTheme.fonts.primary.split(",")[0].replace(/"/g, "")}
          </strong>{" "}
          | Animation: <strong>{currentTheme.animation.duration}</strong>
        </p>
      </section>
    </div>
  );
};

export default Home;
