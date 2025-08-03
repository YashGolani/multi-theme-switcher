import React from "react";
import { ErrorBoundary as ReactErrorBoundary } from "react-error-boundary";
import type { ReactNode } from "react";
import styles from "./ErrorBoundary.module.css";

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface ErrorFallbackProps {
  error: Error;
  resetErrorBoundary: () => void;
}

const ErrorFallback: React.FC<ErrorFallbackProps> = ({
  error,
  resetErrorBoundary,
}) => {
  return (
    <div className={styles.errorBoundary}>
      <div className={styles.container}>
        <h2 className={styles.title}>Oops! Something went wrong</h2>
        <p className={styles.message}>
          We're sorry, but something unexpected happened. Please try refreshing
          the page.
        </p>
        <button className={styles.button} onClick={resetErrorBoundary}>
          Try Again
        </button>
        <button
          className={styles.button}
          onClick={() => window.location.reload()}
          style={{ marginLeft: "1rem" }}
        >
          Refresh Page
        </button>
        {import.meta.env.DEV && error && (
          <details className={styles.details}>
            <summary>Error Details</summary>
            <pre className={styles.errorText}>{error.stack}</pre>
          </details>
        )}
      </div>
    </div>
  );
};

const ErrorBoundary: React.FC<Props> = ({ children, fallback }) => {
  return (
    <ReactErrorBoundary
      FallbackComponent={fallback ? () => <>{fallback}</> : ErrorFallback}
      onError={(error, errorInfo) => {
        if (import.meta.env.DEV) {
          console.error("ErrorBoundary caught an error:", error, errorInfo);
        }
      }}
      onReset={() => {}}
    >
      {children}
    </ReactErrorBoundary>
  );
};

export default ErrorBoundary;
