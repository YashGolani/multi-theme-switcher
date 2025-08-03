import React, { createContext, useEffect, useState, useCallback } from "react";
import type { ReactNode } from "react";
import type { Theme, ThemeKey } from "../types/theme";
import { themes } from "../types/theme";

interface ThemeContextType {
  currentTheme: Theme;
  currentThemeKey: ThemeKey;
  setTheme: (themeKey: ThemeKey) => void;
  isTransitioning: boolean;
}

export type { ThemeContextType };

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export { ThemeContext };

interface ThemeProviderProps {
  children: ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const [currentThemeKey, setCurrentThemeKey] = useState<ThemeKey>(() => {
    const savedTheme = localStorage.getItem("selectedTheme") as ThemeKey;
    return savedTheme && savedTheme in themes ? savedTheme : "theme1";
  });

  const [isTransitioning, setIsTransitioning] = useState(false);

  const setTheme = useCallback(
    (themeKey: ThemeKey) => {
      if (themeKey === currentThemeKey) return;

      setIsTransitioning(true);

      const timeoutId = setTimeout(() => {
        setCurrentThemeKey(themeKey);
        localStorage.setItem("selectedTheme", themeKey);

        const transitionTimeoutId = setTimeout(() => {
          setIsTransitioning(false);
        }, 300);

        return () => clearTimeout(transitionTimeoutId);
      }, 100);

      return () => clearTimeout(timeoutId);
    },
    [currentThemeKey]
  );

  const currentTheme = themes[currentThemeKey];

  useEffect(() => {
    const root = document.documentElement;

    Object.entries(currentTheme.colors).forEach(([key, value]) => {
      root.style.setProperty(`--color-${key}`, value);
    });

    Object.entries(currentTheme.fonts).forEach(([key, value]) => {
      root.style.setProperty(`--font-${key}`, value);
    });

    Object.entries(currentTheme.spacing).forEach(([key, value]) => {
      root.style.setProperty(`--spacing-${key}`, value);
    });

    root.style.setProperty(
      "--animation-duration",
      currentTheme.animation.duration
    );
    root.style.setProperty("--animation-easing", currentTheme.animation.easing);

    document.body.className = `theme-${currentThemeKey} layout-${currentTheme.layout}`;

    loadThemeFonts(currentTheme);
  }, [currentTheme, currentThemeKey]);

  const value: ThemeContextType = {
    currentTheme,
    currentThemeKey,
    setTheme,
    isTransitioning,
  };

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
};

const loadThemeFonts = (theme: Theme) => {
  const fontLinks = document.querySelectorAll("link[data-theme-font]");
  fontLinks.forEach((link) => link.remove());

  if (!document.querySelector('link[href="https://fonts.googleapis.com"]')) {
    const preconnect1 = document.createElement("link");
    preconnect1.rel = "preconnect";
    preconnect1.href = "https://fonts.googleapis.com";
    document.head.appendChild(preconnect1);

    const preconnect2 = document.createElement("link");
    preconnect2.rel = "preconnect";
    preconnect2.href = "https://fonts.gstatic.com";
    preconnect2.crossOrigin = "anonymous";
    document.head.appendChild(preconnect2);
  }

  const fontsToLoad: string[] = [];

  if (theme.fonts.primary.includes("Pacifico")) {
    fontsToLoad.push("Pacifico:400");
  }
  if (theme.fonts.primary.includes("Playfair Display")) {
    fontsToLoad.push("Playfair+Display:400,700");
  }
  if (theme.fonts.secondary.includes("Nunito")) {
    fontsToLoad.push("Nunito:400,600,700");
  }
  if (theme.fonts.primary.includes("Inter")) {
    fontsToLoad.push("Inter:400,500,600,700");
  }

  if (fontsToLoad.length > 0) {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = `https://fonts.googleapis.com/css2?${fontsToLoad
      .map((font) => `family=${font}`)
      .join("&")}&display=swap`;
    link.setAttribute("data-theme-font", "true");
    document.head.appendChild(link);
  }
};
