import { MantineProvider, createTheme } from "@mantine/core";
import type React from "react";
import { createContext, useContext, useEffect, useState } from "react";

// Import CSS files
import "./styles/root.css";
import "./styles/light.css";
import "./styles/dark.css";
import "./styles/blue.css";

export type ThemeName = "light" | "dark" | "blue";

interface ThemeContextType {
  currentTheme: ThemeName;
  setTheme: (theme: ThemeName) => void;
  availableThemes: ThemeName[];
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

interface ThemeProviderProps {
  children: React.ReactNode;
  defaultTheme?: ThemeName;
}

// Base Mantine theme that works with our CSS variables
const baseTheme = createTheme({
  primaryColor: "vtx5Blue",
  fontFamily: "var(--vtx5-font-family)",
  fontFamilyMonospace: "var(--vtx5-font-mono)",
  colors: {
    vtx5Blue: [
      "var(--vtx5-blue-50)",
      "var(--vtx5-blue-100)",
      "var(--vtx5-blue-200)",
      "var(--vtx5-blue-300)",
      "var(--vtx5-blue-400)",
      "var(--vtx5-blue-500)",
      "var(--vtx5-blue-600)",
      "var(--vtx5-blue-700)",
      "var(--vtx5-blue-800)",
      "var(--vtx5-blue-900)",
    ],
  },
  spacing: {
    xs: "var(--vtx5-spacing-xs)",
    sm: "var(--vtx5-spacing-sm)",
    md: "var(--vtx5-spacing-md)",
    lg: "var(--vtx5-spacing-lg)",
    xl: "var(--vtx5-spacing-xl)",
  },
  radius: {
    xs: "var(--vtx5-radius-sm)",
    sm: "var(--vtx5-radius-md)",
    md: "var(--vtx5-radius-lg)",
    lg: "var(--vtx5-radius-xl)",
    xl: "var(--vtx5-radius-2xl)",
  },
  shadows: {
    xs: "var(--vtx5-shadow-sm)",
    sm: "var(--vtx5-shadow-sm)",
    md: "var(--vtx5-shadow-md)",
    lg: "var(--vtx5-shadow-lg)",
    xl: "var(--vtx5-shadow-xl)",
  },
});

export function ThemeProvider({ children, defaultTheme = "light" }: ThemeProviderProps) {
  const [currentTheme, setCurrentTheme] = useState<ThemeName>(defaultTheme);

  // Apply theme to document element on mount and change
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", currentTheme);
  }, [currentTheme]);

  // Load theme preference on mount (can use localStorage, cookies, or user preferences)
  useEffect(() => {
    const savedTheme = localStorage.getItem("vtx5-theme") as ThemeName;
    if (savedTheme && ["light", "dark", "blue"].includes(savedTheme)) {
      setCurrentTheme(savedTheme);
    }
  }, []);

  // Save theme preference and apply to DOM
  const setTheme = (theme: ThemeName) => {
    setCurrentTheme(theme);
    localStorage.setItem("vtx5-theme", theme);
    document.documentElement.setAttribute("data-theme", theme);
  };

  const contextValue: ThemeContextType = {
    currentTheme,
    setTheme,
    availableThemes: ["light", "dark", "blue"],
  };

  return (
    <ThemeContext.Provider value={contextValue}>
      <MantineProvider
        theme={baseTheme}
        defaultColorScheme={currentTheme === "dark" ? "dark" : "light"}
      >
        {children}
      </MantineProvider>
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
