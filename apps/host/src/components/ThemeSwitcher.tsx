import { ActionIcon, Button, Group, Menu, Text } from "@mantine/core";
import { type Icon, IconDroplet, IconMoon, IconPalette, IconSun } from "@tabler/icons-react";
import React from "react";
import { type ThemeName, useTheme } from "../ThemeProvider";

interface ThemeSwitcherProps {
  variant?: "button" | "menu";
  size?: "xs" | "sm" | "md" | "lg";
}

export function ThemeSwitcher({ variant = "menu", size = "sm" }: ThemeSwitcherProps) {
  const { currentTheme, setTheme, availableThemes } = useTheme();

  const themeConfig: Record<ThemeName, { label: string; icon: Icon; color: string }> = {
    light: {
      label: "Light",
      icon: IconSun,
      color: "yellow",
    },
    dark: {
      label: "Dark",
      icon: IconMoon,
      color: "blue",
    },
    blue: {
      label: "CoreHub Blue",
      icon: IconDroplet,
      color: "vtx5Blue",
    },
  };

  const getCurrentIcon = () => {
    const IconComponent = themeConfig[currentTheme]?.icon || IconPalette;
    return <IconComponent size={16} />;
  };

  if (variant === "button") {
    return (
      <Group gap="xs">
        {availableThemes.map((theme) => {
          const config = themeConfig[theme];
          const IconComponent = config.icon;
          return (
            <Button
              key={theme}
              variant={currentTheme === theme ? "filled" : "light"}
              size={size}
              leftSection={<IconComponent size={14} />}
              onClick={() => setTheme(theme)}
            >
              {config.label}
            </Button>
          );
        })}
      </Group>
    );
  }

  return (
    <Menu shadow="md" width={200}>
      <Menu.Target>
        <ActionIcon variant="subtle" size={size} aria-label="Switch theme">
          {getCurrentIcon()}
        </ActionIcon>
      </Menu.Target>

      <Menu.Dropdown>
        <Menu.Label>Choose Theme</Menu.Label>
        {availableThemes.map((theme) => {
          const config = themeConfig[theme];
          const IconComponent = config.icon;
          return (
            <Menu.Item
              key={theme}
              leftSection={<IconComponent size={14} />}
              onClick={() => setTheme(theme)}
              style={{
                backgroundColor:
                  currentTheme === theme ? "var(--mantine-color-blue-light)" : undefined,
              }}
            >
              <Group justify="space-between">
                <Text size="sm">{config.label}</Text>
                {currentTheme === theme && (
                  <Text size="xs" c="dimmed">
                    Active
                  </Text>
                )}
              </Group>
            </Menu.Item>
          );
        })}
      </Menu.Dropdown>
    </Menu>
  );
}

export default ThemeSwitcher;
