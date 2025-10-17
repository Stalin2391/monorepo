import { Badge, Button, Card, Group, Paper, Stack, Text, Title } from "@mantine/core";
import React from "react";
import { useTheme } from "../ThemeProvider";
import { ThemeSwitcher } from "../components/ThemeSwitcher";

export function CSSThemeDemo() {
  const { currentTheme } = useTheme();

  return (
    <div style={{ padding: "var(--corehub-spacing-xl)" }}>
      <Stack gap="var(--corehub-spacing-lg)">
        {/* Header */}
        <Paper
          style={{
            padding: "var(--corehub-spacing-xl)",
            backgroundColor: "var(--corehub-card-bg)",
            border: "1px solid var(--corehub-card-border)",
            borderRadius: "var(--corehub-radius-lg)",
            boxShadow: "var(--corehub-shadow-md)",
          }}
        >
          <Group justify="space-between" align="center">
            <div>
              <Title
                order={1}
                style={{
                  color: "var(--corehub-text-primary)",
                  marginBottom: "var(--corehub-spacing-sm)",
                }}
              >
                CSS Variables Theme System
              </Title>
              <Text
                style={{
                  color: "var(--corehub-text-secondary)",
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
            backgroundColor: "var(--corehub-primary-light)",
            border: "1px solid var(--corehub-border-primary)",
            borderRadius: "var(--corehub-radius-lg)",
          }}
        >
          <Group justify="space-between">
            <div>
              <Title
                order={3}
                style={{
                  color: "var(--corehub-primary)",
                  marginBottom: "var(--corehub-spacing-xs)",
                }}
              >
                Active Theme: {currentTheme}
              </Title>
              <Text style={{ color: "var(--corehub-text-secondary)" }}>
                Colors and styles are dynamically applied using CSS custom properties
              </Text>
            </div>
            <Badge
              style={{
                backgroundColor: "var(--corehub-primary)",
                color: "var(--corehub-text-inverse)",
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
            gap: "var(--corehub-spacing-lg)",
          }}
        >
          {/* Background Colors Card */}
          <Card
            style={{
              backgroundColor: "var(--corehub-card-bg)",
              border: "1px solid var(--corehub-card-border)",
              borderRadius: "var(--corehub-radius-lg)",
              padding: "var(--corehub-spacing-lg)",
            }}
          >
            <Title
              order={4}
              style={{
                color: "var(--corehub-text-primary)",
                marginBottom: "var(--corehub-spacing-md)",
              }}
            >
              Background Variables
            </Title>
            <Stack gap="var(--corehub-spacing-sm)">
              <div
                style={{
                  padding: "var(--corehub-spacing-md)",
                  backgroundColor: "var(--corehub-bg-primary)",
                  border: "1px solid var(--corehub-border-primary)",
                  borderRadius: "var(--corehub-radius-md)",
                }}
              >
                <Text
                  style={{
                    color: "var(--corehub-text-primary)",
                    fontFamily: "var(--corehub-font-mono)",
                  }}
                >
                  --corehub-bg-primary
                </Text>
              </div>
              <div
                style={{
                  padding: "var(--corehub-spacing-md)",
                  backgroundColor: "var(--corehub-bg-secondary)",
                  border: "1px solid var(--corehub-border-primary)",
                  borderRadius: "var(--corehub-radius-md)",
                }}
              >
                <Text
                  style={{
                    color: "var(--corehub-text-primary)",
                    fontFamily: "var(--corehub-font-mono)",
                  }}
                >
                  --corehub-bg-secondary
                </Text>
              </div>
              <div
                style={{
                  padding: "var(--corehub-spacing-md)",
                  backgroundColor: "var(--corehub-bg-tertiary)",
                  border: "1px solid var(--corehub-border-primary)",
                  borderRadius: "var(--corehub-radius-md)",
                }}
              >
                <Text
                  style={{
                    color: "var(--corehub-text-primary)",
                    fontFamily: "var(--corehub-font-mono)",
                  }}
                >
                  --corehub-bg-tertiary
                </Text>
              </div>
            </Stack>
          </Card>

          {/* Text Colors Card */}
          <Card
            style={{
              backgroundColor: "var(--corehub-card-bg)",
              border: "1px solid var(--corehub-card-border)",
              borderRadius: "var(--corehub-radius-lg)",
              padding: "var(--corehub-spacing-lg)",
            }}
          >
            <Title
              order={4}
              style={{
                color: "var(--corehub-text-primary)",
                marginBottom: "var(--corehub-spacing-md)",
              }}
            >
              Text Variables
            </Title>
            <Stack gap="var(--corehub-spacing-sm)">
              <Text
                style={{
                  color: "var(--corehub-text-primary)",
                  fontSize: "1.1rem",
                  fontWeight: 600,
                }}
              >
                Primary Text (--corehub-text-primary)
              </Text>
              <Text style={{ color: "var(--corehub-text-secondary)" }}>
                Secondary Text (--corehub-text-secondary)
              </Text>
              <Text style={{ color: "var(--corehub-text-tertiary)" }}>
                Tertiary Text (--corehub-text-tertiary)
              </Text>
              <Text style={{ color: "var(--corehub-text-disabled)" }}>
                Disabled Text (--corehub-text-disabled)
              </Text>
            </Stack>
          </Card>

          {/* Brand Colors Card */}
          <Card
            style={{
              backgroundColor: "var(--corehub-card-bg)",
              border: "1px solid var(--corehub-card-border)",
              borderRadius: "var(--corehub-radius-lg)",
              padding: "var(--corehub-spacing-lg)",
            }}
          >
            <Title
              order={4}
              style={{
                color: "var(--corehub-text-primary)",
                marginBottom: "var(--corehub-spacing-md)",
              }}
            >
              Brand Variables
            </Title>
            <Stack gap="var(--corehub-spacing-sm)">
              <Button
                style={{
                  backgroundColor: "var(--corehub-primary)",
                  color: "var(--corehub-text-inverse)",
                  border: "none",
                  borderRadius: "var(--corehub-radius-md)",
                  padding: "var(--corehub-spacing-sm) var(--corehub-spacing-md)",
                  cursor: "pointer",
                  transition: "var(--corehub-transition-fast)",
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.backgroundColor = "var(--corehub-primary-hover)";
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.backgroundColor = "var(--corehub-primary)";
                }}
              >
                Primary Button
              </Button>
              <div
                style={{
                  padding: "var(--corehub-spacing-md)",
                  backgroundColor: "var(--corehub-primary-light)",
                  border: "1px solid var(--corehub-primary)",
                  borderRadius: "var(--corehub-radius-md)",
                  color: "var(--corehub-primary)",
                }}
              >
                Primary Light Background
              </div>
            </Stack>
          </Card>

          {/* Status Colors Card */}
          <Card
            style={{
              backgroundColor: "var(--corehub-card-bg)",
              border: "1px solid var(--corehub-card-border)",
              borderRadius: "var(--corehub-radius-lg)",
              padding: "var(--corehub-spacing-lg)",
            }}
          >
            <Title
              order={4}
              style={{
                color: "var(--corehub-text-primary)",
                marginBottom: "var(--corehub-spacing-md)",
              }}
            >
              Status Variables
            </Title>
            <Stack gap="var(--corehub-spacing-sm)">
              <div
                style={{
                  padding: "var(--corehub-spacing-sm) var(--corehub-spacing-md)",
                  backgroundColor: "var(--corehub-success-bg)",
                  color: "var(--corehub-success)",
                  borderRadius: "var(--corehub-radius-md)",
                  border: "1px solid var(--corehub-success)",
                }}
              >
                Success (--corehub-success)
              </div>
              <div
                style={{
                  padding: "var(--corehub-spacing-sm) var(--corehub-spacing-md)",
                  backgroundColor: "var(--corehub-error-bg)",
                  color: "var(--corehub-error)",
                  borderRadius: "var(--corehub-radius-md)",
                  border: "1px solid var(--corehub-error)",
                }}
              >
                Error (--corehub-error)
              </div>
              <div
                style={{
                  padding: "var(--corehub-spacing-sm) var(--corehub-spacing-md)",
                  backgroundColor: "var(--corehub-warning-bg)",
                  color: "var(--corehub-warning)",
                  borderRadius: "var(--corehub-radius-md)",
                  border: "1px solid var(--corehub-warning)",
                }}
              >
                Warning (--corehub-warning)
              </div>
            </Stack>
          </Card>
        </div>

        {/* Usage Example */}
        <Paper
          style={{
            padding: "var(--corehub-spacing-xl)",
            backgroundColor: "var(--corehub-bg-secondary)",
            border: "1px solid var(--corehub-border-primary)",
            borderRadius: "var(--corehub-radius-lg)",
          }}
        >
          <Title
            order={3}
            style={{
              color: "var(--corehub-text-primary)",
              marginBottom: "var(--corehub-spacing-md)",
            }}
          >
            How to Use CSS Variables
          </Title>
          <div
            style={{
              backgroundColor: "var(--corehub-card-bg)",
              border: "1px solid var(--corehub-border-secondary)",
              borderRadius: "var(--corehub-radius-md)",
              padding: "var(--corehub-spacing-lg)",
              fontFamily: "var(--corehub-font-mono)",
              fontSize: "0.9rem",
            }}
          >
            <Text
              style={{
                color: "var(--corehub-text-secondary)",
                marginBottom: "var(--corehub-spacing-sm)",
              }}
            >
              CSS Example:
            </Text>
            <div style={{ color: "var(--corehub-text-primary)" }}>
              {`/* Use CSS variables directly in your styles */
.my-component {
  background-color: var(--corehub-bg-primary);
  color: var(--corehub-text-primary);
  border: 1px solid var(--corehub-border-primary);
  border-radius: var(--corehub-radius-md);
  padding: var(--corehub-spacing-md);
  box-shadow: var(--corehub-shadow-sm);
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
