import { Badge, Button, Card, Group, Paper, Stack, Text, Title } from "@mantine/core";
import React from "react";
import { useTheme } from "../ThemeProvider";
import { ThemeSwitcher } from "../components/ThemeSwitcher";

export function CSSThemeDemo() {
  const { currentTheme } = useTheme();

  return (
    <div style={{ padding: "var(--vtx5-spacing-xl)" }}>
      <Stack gap="var(--vtx5-spacing-lg)">
        {/* Header */}
        <Paper
          style={{
            padding: "var(--vtx5-spacing-xl)",
            backgroundColor: "var(--vtx5-card-bg)",
            border: "1px solid var(--vtx5-card-border)",
            borderRadius: "var(--vtx5-radius-lg)",
            boxShadow: "var(--vtx5-shadow-md)",
          }}
        >
          <Group justify="space-between" align="center">
            <div>
              <Title
                order={1}
                style={{
                  color: "var(--vtx5-text-primary)",
                  marginBottom: "var(--vtx5-spacing-sm)",
                }}
              >
                CSS Variables Theme System
              </Title>
              <Text
                style={{
                  color: "var(--vtx5-text-secondary)",
                  fontSize: "1.1rem",
                }}
              >
                Experience our modern CSS-based theming with data-theme attributes
              </Text>
            </div>
            <ThemeSwitcher variant="button" />
          </Group>
        </Paper>

        {/* Current Theme Info */}
        <Card
          style={{
            backgroundColor: "var(--vtx5-primary-light)",
            border: "1px solid var(--vtx5-border-primary)",
            borderRadius: "var(--vtx5-radius-lg)",
          }}
        >
          <Group justify="space-between">
            <div>
              <Title
                order={3}
                style={{ color: "var(--vtx5-primary)", marginBottom: "var(--vtx5-spacing-xs)" }}
              >
                Active Theme: {currentTheme}
              </Title>
              <Text style={{ color: "var(--vtx5-text-secondary)" }}>
                Colors and styles are dynamically applied using CSS custom properties
              </Text>
            </div>
            <Badge
              style={{
                backgroundColor: "var(--vtx5-primary)",
                color: "var(--vtx5-text-inverse)",
              }}
            >
              data-theme="{currentTheme}"
            </Badge>
          </Group>
        </Card>

        {/* CSS Variables Examples */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "var(--vtx5-spacing-lg)",
          }}
        >
          {/* Background Colors Card */}
          <Card
            style={{
              backgroundColor: "var(--vtx5-card-bg)",
              border: "1px solid var(--vtx5-card-border)",
              borderRadius: "var(--vtx5-radius-lg)",
              padding: "var(--vtx5-spacing-lg)",
            }}
          >
            <Title
              order={4}
              style={{ color: "var(--vtx5-text-primary)", marginBottom: "var(--vtx5-spacing-md)" }}
            >
              Background Variables
            </Title>
            <Stack gap="var(--vtx5-spacing-sm)">
              <div
                style={{
                  padding: "var(--vtx5-spacing-md)",
                  backgroundColor: "var(--vtx5-bg-primary)",
                  border: "1px solid var(--vtx5-border-primary)",
                  borderRadius: "var(--vtx5-radius-md)",
                }}
              >
                <Text
                  style={{ color: "var(--vtx5-text-primary)", fontFamily: "var(--vtx5-font-mono)" }}
                >
                  --vtx5-bg-primary
                </Text>
              </div>
              <div
                style={{
                  padding: "var(--vtx5-spacing-md)",
                  backgroundColor: "var(--vtx5-bg-secondary)",
                  border: "1px solid var(--vtx5-border-primary)",
                  borderRadius: "var(--vtx5-radius-md)",
                }}
              >
                <Text
                  style={{ color: "var(--vtx5-text-primary)", fontFamily: "var(--vtx5-font-mono)" }}
                >
                  --vtx5-bg-secondary
                </Text>
              </div>
              <div
                style={{
                  padding: "var(--vtx5-spacing-md)",
                  backgroundColor: "var(--vtx5-bg-tertiary)",
                  border: "1px solid var(--vtx5-border-primary)",
                  borderRadius: "var(--vtx5-radius-md)",
                }}
              >
                <Text
                  style={{ color: "var(--vtx5-text-primary)", fontFamily: "var(--vtx5-font-mono)" }}
                >
                  --vtx5-bg-tertiary
                </Text>
              </div>
            </Stack>
          </Card>

          {/* Text Colors Card */}
          <Card
            style={{
              backgroundColor: "var(--vtx5-card-bg)",
              border: "1px solid var(--vtx5-card-border)",
              borderRadius: "var(--vtx5-radius-lg)",
              padding: "var(--vtx5-spacing-lg)",
            }}
          >
            <Title
              order={4}
              style={{ color: "var(--vtx5-text-primary)", marginBottom: "var(--vtx5-spacing-md)" }}
            >
              Text Variables
            </Title>
            <Stack gap="var(--vtx5-spacing-sm)">
              <Text
                style={{
                  color: "var(--vtx5-text-primary)",
                  fontSize: "1.1rem",
                  fontWeight: 600,
                }}
              >
                Primary Text (--vtx5-text-primary)
              </Text>
              <Text style={{ color: "var(--vtx5-text-secondary)" }}>
                Secondary Text (--vtx5-text-secondary)
              </Text>
              <Text style={{ color: "var(--vtx5-text-tertiary)" }}>
                Tertiary Text (--vtx5-text-tertiary)
              </Text>
              <Text style={{ color: "var(--vtx5-text-disabled)" }}>
                Disabled Text (--vtx5-text-disabled)
              </Text>
            </Stack>
          </Card>

          {/* Brand Colors Card */}
          <Card
            style={{
              backgroundColor: "var(--vtx5-card-bg)",
              border: "1px solid var(--vtx5-card-border)",
              borderRadius: "var(--vtx5-radius-lg)",
              padding: "var(--vtx5-spacing-lg)",
            }}
          >
            <Title
              order={4}
              style={{ color: "var(--vtx5-text-primary)", marginBottom: "var(--vtx5-spacing-md)" }}
            >
              Brand Variables
            </Title>
            <Stack gap="var(--vtx5-spacing-sm)">
              <Button
                style={{
                  backgroundColor: "var(--vtx5-primary)",
                  color: "var(--vtx5-text-inverse)",
                  border: "none",
                  borderRadius: "var(--vtx5-radius-md)",
                  padding: "var(--vtx5-spacing-sm) var(--vtx5-spacing-md)",
                  cursor: "pointer",
                  transition: "var(--vtx5-transition-fast)",
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.backgroundColor = "var(--vtx5-primary-hover)";
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.backgroundColor = "var(--vtx5-primary)";
                }}
              >
                Primary Button
              </Button>
              <div
                style={{
                  padding: "var(--vtx5-spacing-md)",
                  backgroundColor: "var(--vtx5-primary-light)",
                  border: "1px solid var(--vtx5-primary)",
                  borderRadius: "var(--vtx5-radius-md)",
                  color: "var(--vtx5-primary)",
                }}
              >
                Primary Light Background
              </div>
            </Stack>
          </Card>

          {/* Status Colors Card */}
          <Card
            style={{
              backgroundColor: "var(--vtx5-card-bg)",
              border: "1px solid var(--vtx5-card-border)",
              borderRadius: "var(--vtx5-radius-lg)",
              padding: "var(--vtx5-spacing-lg)",
            }}
          >
            <Title
              order={4}
              style={{ color: "var(--vtx5-text-primary)", marginBottom: "var(--vtx5-spacing-md)" }}
            >
              Status Variables
            </Title>
            <Stack gap="var(--vtx5-spacing-sm)">
              <div
                style={{
                  padding: "var(--vtx5-spacing-sm) var(--vtx5-spacing-md)",
                  backgroundColor: "var(--vtx5-success-bg)",
                  color: "var(--vtx5-success)",
                  borderRadius: "var(--vtx5-radius-md)",
                  border: "1px solid var(--vtx5-success)",
                }}
              >
                Success (--vtx5-success)
              </div>
              <div
                style={{
                  padding: "var(--vtx5-spacing-sm) var(--vtx5-spacing-md)",
                  backgroundColor: "var(--vtx5-error-bg)",
                  color: "var(--vtx5-error)",
                  borderRadius: "var(--vtx5-radius-md)",
                  border: "1px solid var(--vtx5-error)",
                }}
              >
                Error (--vtx5-error)
              </div>
              <div
                style={{
                  padding: "var(--vtx5-spacing-sm) var(--vtx5-spacing-md)",
                  backgroundColor: "var(--vtx5-warning-bg)",
                  color: "var(--vtx5-warning)",
                  borderRadius: "var(--vtx5-radius-md)",
                  border: "1px solid var(--vtx5-warning)",
                }}
              >
                Warning (--vtx5-warning)
              </div>
            </Stack>
          </Card>
        </div>

        {/* Usage Example */}
        <Paper
          style={{
            padding: "var(--vtx5-spacing-xl)",
            backgroundColor: "var(--vtx5-bg-secondary)",
            border: "1px solid var(--vtx5-border-primary)",
            borderRadius: "var(--vtx5-radius-lg)",
          }}
        >
          <Title
            order={3}
            style={{ color: "var(--vtx5-text-primary)", marginBottom: "var(--vtx5-spacing-md)" }}
          >
            How to Use CSS Variables
          </Title>
          <div
            style={{
              backgroundColor: "var(--vtx5-card-bg)",
              border: "1px solid var(--vtx5-border-secondary)",
              borderRadius: "var(--vtx5-radius-md)",
              padding: "var(--vtx5-spacing-lg)",
              fontFamily: "var(--vtx5-font-mono)",
              fontSize: "0.9rem",
            }}
          >
            <Text
              style={{
                color: "var(--vtx5-text-secondary)",
                marginBottom: "var(--vtx5-spacing-sm)",
              }}
            >
              CSS Example:
            </Text>
            <div style={{ color: "var(--vtx5-text-primary)" }}>
              {`/* Use CSS variables directly in your styles */
.my-component {
  background-color: var(--vtx5-bg-primary);
  color: var(--vtx5-text-primary);
  border: 1px solid var(--vtx5-border-primary);
  border-radius: var(--vtx5-radius-md);
  padding: var(--vtx5-spacing-md);
  box-shadow: var(--vtx5-shadow-sm);
}

/* Variables automatically update based on data-theme */
[data-theme="dark"] .my-component {
  /* Colors change automatically! */
}`}
            </div>
          </div>
        </Paper>
      </Stack>
    </div>
  );
}

export default CSSThemeDemo;
