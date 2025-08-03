import React, { memo } from "react";
import type { Product } from "../../types/api";
import OptimizedImage from "../OptimizedImage/OptimizedImage";
import styles from "./ProductCard.module.css";

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = memo(({ product }) => {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(price);
  };

  const renderStars = (rating: number) => {
    const stars = Math.round(rating);
    return "★".repeat(stars) + "☆".repeat(5 - stars);
  };

  return (
    <div className={styles.card}>
      <div className={styles.imageContainer}>
        <OptimizedImage
          src={product.image}
          alt={product.title}
          className={styles.image}
          loading="lazy"
          timeout={2000}
        />
      </div>

      <div className={styles.content}>
        <div className={styles.category}>{product.category}</div>
        <h3 className={styles.title}>{product.title}</h3>
        <p className={styles.description}>{product.description}</p>

        <div className={styles.footer}>
          <span className={styles.price}>{formatPrice(product.price)}</span>
          <div className={styles.rating}>
            <span className={styles.stars}>
              {renderStars(product.rating.rate)}
            </span>
            <span>({product.rating.count})</span>
          </div>
        </div>
      </div>
    </div>
  );
});

ProductCard.displayName = "ProductCard";

export default ProductCard;
