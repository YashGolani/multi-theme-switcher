import React, { useState, useEffect } from "react";

interface OptimizedImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: "lazy" | "eager";
  timeout?: number;
}

const OptimizedImage: React.FC<OptimizedImageProps> = ({
  src,
  alt,
  className,
  loading = "lazy",
  timeout = 8000,
}) => {
  const [imageSrc, setImageSrc] = useState<string>("");
  const [isLoading, setIsLoading] = useState(true);

  const fallbackImage = `data:image/svg+xml;base64,${btoa(`<svg width="400" height="400" xmlns="http://www.w3.org/2000/svg">
    <rect width="100%" height="100%" fill="#f8fafc"/>
    <rect x="50" y="100" width="300" height="200" fill="#e2e8f0" rx="8"/>
    <circle cx="200" cy="170" r="30" fill="#cbd5e1"/>
    <text x="50%" y="320" font-family="Arial, sans-serif" font-size="16" font-weight="600" fill="#64748b" text-anchor="middle">Product Image</text>
    <text x="50%" y="340" font-family="Arial, sans-serif" font-size="12" fill="#94a3b8" text-anchor="middle">Loading...</text>
  </svg>`)}`;

  useEffect(() => {
    if (!src) {
      setImageSrc(fallbackImage);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);

    const img = new Image();
    const timeoutId = setTimeout(() => {
      setImageSrc(fallbackImage);
      setIsLoading(false);
    }, timeout);

    img.onload = () => {
      clearTimeout(timeoutId);
      setImageSrc(src);
      setIsLoading(false);
    };

    img.onerror = () => {
      clearTimeout(timeoutId);
      setImageSrc(fallbackImage);
      setIsLoading(false);
    };

    img.src = src;

    return () => {
      clearTimeout(timeoutId);
    };
  }, [src, timeout, fallbackImage]);

  return (
    <div style={{ position: "relative" }}>
      {isLoading && (
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "var(--color-surface)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: "8px",
          }}
        >
          <div
            style={{
              width: "20px",
              height: "20px",
              border: "2px solid var(--color-border)",
              borderTop: "2px solid var(--color-primary)",
              borderRadius: "50%",
              animation: "spin 1s linear infinite",
            }}
          />
        </div>
      )}
      <img
        src={imageSrc}
        alt={alt}
        className={className}
        loading={loading}
        style={{
          opacity: isLoading ? 0 : 1,
          transition: "opacity 0.3s ease",
        }}
      />
    </div>
  );
};

export default OptimizedImage;
