export interface Theme {
  name: string;
  colors: {
    primary: string;
    secondary: string;
    background: string;
    surface: string;
    text: string;
    textSecondary: string;
    accent: string;
    border: string;
  };
  fonts: {
    primary: string;
    secondary: string;
    heading: string;
  };
  spacing: {
    xs: string;
    sm: string;
    md: string;
    lg: string;
    xl: string;
  };
  layout: "default" | "sidebar" | "grid";
  animation: {
    duration: string;
    easing: string;
  };
}

export const themes: Record<string, Theme> = {
  theme1: {
    name: "Minimalist",
    colors: {
      primary: "#2563eb",
      secondary: "#64748b",
      background: "#ffffff",
      surface: "#f8fafc",
      text: "#1e293b",
      textSecondary: "#64748b",
      accent: "#3b82f6",
      border: "#e2e8f0",
    },
    fonts: {
      primary:
        '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      secondary: '"Inter", sans-serif',
      heading: '"Inter", sans-serif',
    },
    spacing: {
      xs: "0.5rem",
      sm: "1rem",
      md: "1.5rem",
      lg: "2rem",
      xl: "3rem",
    },
    layout: "default",
    animation: {
      duration: "0.3s",
      easing: "ease-in-out",
    },
  },
  theme2: {
    name: "Dark Sidebar",
    colors: {
      primary: "#f59e0b",
      secondary: "#6b7280",
      background: "#111827",
      surface: "#1f2937",
      text: "#f9fafb",
      textSecondary: "#d1d5db",
      accent: "#fbbf24",
      border: "#374151",
    },
    fonts: {
      primary: '"Playfair Display", Georgia, serif',
      secondary: '"Playfair Display", serif',
      heading: '"Playfair Display", serif',
    },
    spacing: {
      xs: "0.75rem",
      sm: "1.25rem",
      md: "2rem",
      lg: "2.5rem",
      xl: "4rem",
    },
    layout: "sidebar",
    animation: {
      duration: "0.4s",
      easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    },
  },
  theme3: {
    name: "Colorful Cards",
    colors: {
      primary: "#ec4899",
      secondary: "#8b5cf6",
      background: "#fef3c7",
      surface: "#ffffff",
      text: "#1f2937",
      textSecondary: "#6b7280",
      accent: "#f59e0b",
      border: "#fbbf24",
    },
    fonts: {
      primary: '"Pacifico", cursive',
      secondary: '"Nunito", sans-serif',
      heading: '"Pacifico", cursive',
    },
    spacing: {
      xs: "0.25rem",
      sm: "0.75rem",
      md: "1.25rem",
      lg: "2rem",
      xl: "3.5rem",
    },
    layout: "grid",
    animation: {
      duration: "0.5s",
      easing: "cubic-bezier(0.68, -0.55, 0.265, 1.55)",
    },
  },
};

export type ThemeKey = keyof typeof themes;
