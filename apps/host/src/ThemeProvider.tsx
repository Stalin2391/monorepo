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
  fontFamily: "var(--corehub-font-family)",
  fontFamilyMonospace: "var(--corehub-font-mono)",
  colors: {
    vtx5Blue: [
      "var(--corehub-blue-50)",
      "var(--corehub-blue-100)",
      "var(--corehub-blue-200)",
      "var(--corehub-blue-300)",
      "var(--corehub-blue-400)",
      "var(--corehub-blue-500)",
      "var(--corehub-blue-600)",
      "var(--corehub-blue-700)",
      "var(--corehub-blue-800)",
      "var(--corehub-blue-900)",
    ],
  },
  spacing: {
    xs: "var(--corehub-spacing-xs)",
    sm: "var(--corehub-spacing-sm)",
    md: "var(--corehub-spacing-md)",
    lg: "var(--corehub-spacing-lg)",
    xl: "var(--corehub-spacing-xl)",
  },
  radius: {
    xs: "var(--corehub-radius-sm)",
    sm: "var(--corehub-radius-md)",
    md: "var(--corehub-radius-lg)",
    lg: "var(--corehub-radius-xl)",
    xl: "var(--corehub-radius-2xl)",
  },
  shadows: {
    xs: "var(--corehub-shadow-sm)",
    sm: "var(--corehub-shadow-sm)",
    md: "var(--corehub-shadow-md)",
    lg: "var(--corehub-shadow-lg)",
    xl: "var(--corehub-shadow-xl)",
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
    const savedTheme = localStorage.getItem("corehub-theme") as ThemeName;
    if (savedTheme && ["light", "dark", "blue"].includes(savedTheme)) {
      setCurrentTheme(savedTheme);
    }
  }, []);

  // Save theme preference and apply to DOM
  const setTheme = (theme: ThemeName) => {
    setCurrentTheme(theme);
    localStorage.setItem("corehub-theme", theme);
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
