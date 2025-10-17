import { type MantineColorsTuple, createTheme } from "@mantine/core";

// Custom CoreHub Blue color palette
const vtx5Blue: MantineColorsTuple = [
  "#e7f5ff",
  "#d0ebff",
  "#a5d8ff",
  "#74c0fc",
  "#339af0",
  "#228be6",
  "#1c7ed6",
  "#1971c2",
  "#1864ab",
  "#0b4d8c",
];

// Base theme configuration shared across all themes
const baseThemeConfig = {
  fontFamily:
    "Inter, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Oxygen, Ubuntu, Cantarell, sans-serif",
  headings: {
    fontFamily:
      "Inter, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Oxygen, Ubuntu, Cantarell, sans-serif",
    fontWeight: "600",
  },
  components: {
    Button: {
      defaultProps: {
        size: "sm",
        radius: "md",
      },
      styles: {
        root: {
          transition: "all 0.2s ease",
        },
      },
    },
    Card: {
      defaultProps: {
        withBorder: true,
        shadow: "sm",
        radius: "md",
      },
    },
    AppShell: {
      styles: {
        header: {
          borderBottom: "1px solid var(--mantine-color-gray-3)",
        },
        navbar: {
          borderRight: "1px solid var(--mantine-color-gray-3)",
        },
      },
    },
    Title: {
      styles: {
        root: {
          fontWeight: 600,
        },
      },
    },
  },
};

// Light Theme
export const lightTheme = createTheme({
  ...baseThemeConfig,
  primaryColor: "blue",
  colors: {
    vtx5Blue,
  },
  other: {
    name: "light",
    background: "#ffffff",
    surface: "#f8f9fa",
    border: "#e9ecef",
  },
});

// Dark Theme
export const darkTheme = createTheme({
  ...baseThemeConfig,
  primaryColor: "blue",
  colors: {
    vtx5Blue,
  },
  other: {
    name: "dark",
    background: "#1a1b1e",
    surface: "#25262b",
    border: "#373a40",
  },
  components: {
    ...baseThemeConfig.components,
    AppShell: {
      styles: {
        header: {
          borderBottom: "1px solid var(--mantine-color-dark-4)",
          backgroundColor: "var(--mantine-color-dark-7)",
        },
        navbar: {
          borderRight: "1px solid var(--mantine-color-dark-4)",
          backgroundColor: "var(--mantine-color-dark-7)",
        },
      },
    },
  },
});

// Blue Theme (CoreHub Brand Theme)
export const blueTheme = createTheme({
  ...baseThemeConfig,
  primaryColor: "vtx5Blue",
  colors: {
    vtx5Blue,
  },
  other: {
    name: "blue",
    background: "#f0f8ff",
    surface: "#e7f3ff",
    border: "#b8daff",
  },
  components: {
    ...baseThemeConfig.components,
    AppShell: {
      styles: {
        header: {
          borderBottom: "1px solid var(--mantine-color-vtx5Blue-2)",
          backgroundColor: "var(--mantine-color-vtx5Blue-0)",
        },
        navbar: {
          borderRight: "1px solid var(--mantine-color-vtx5Blue-2)",
          backgroundColor: "var(--mantine-color-vtx5Blue-0)",
        },
      },
    },
    Button: {
      ...baseThemeConfig.components?.Button,
      styles: {
        root: {
          '&[data-variant="filled"]': {
            background:
              "linear-gradient(45deg, var(--mantine-color-vtx5Blue-6), var(--mantine-color-vtx5Blue-5))",
            "&:hover": {
              background:
                "linear-gradient(45deg, var(--mantine-color-vtx5Blue-7), var(--mantine-color-vtx5Blue-6))",
            },
          },
        },
      },
    },
  },
});

// Default theme (light)
export const theme = lightTheme;

// Theme utilities
export const themes = {
  light: lightTheme,
  dark: darkTheme,
  blue: blueTheme,
} as const;

export type ThemeName = keyof typeof themes;

// Theme hook for easy theme switching
export const getThemeByName = (themeName: ThemeName) => {
  return themes[themeName] || lightTheme;
};
