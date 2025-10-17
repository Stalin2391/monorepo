import { Badge, Button, Card, Group, Stack, Text, Title } from "@mantine/core";
import type { Meta, StoryObj } from "@storybook/react";

const Welcome = () => (
  <Stack gap="xl" style={{ maxWidth: 600, margin: "0 auto", padding: "2rem" }}>
    <div style={{ textAlign: "center" }}>
      <svg width="120" height="40" viewBox="0 0 120 40" style={{ marginBottom: "1rem" }}>
        <title>CoreHub Logo</title>
        <defs>
          <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: "#228BE6", stopOpacity: 1 }} />
            <stop offset="100%" style={{ stopColor: "#1971C2", stopOpacity: 1 }} />
          </linearGradient>
        </defs>
        <path
          d="M8 8 L16 28 L24 8"
          stroke="url(#logoGradient)"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M32 8 L48 8 M40 8 L40 28"
          stroke="url(#logoGradient)"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M56 8 L72 28 M72 8 L56 28"
          stroke="url(#logoGradient)"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M80 8 L96 8 L96 15 L80 18 L96 18 L96 28 L80 28"
          stroke="url(#logoGradient)"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="104" cy="18" r="6" fill="url(#logoGradient)" opacity="0.8" />
        <circle cx="104" cy="18" r="3" fill="white" />
      </svg>

      <Title order={1} c="blue" mb="xs">
        CoreHub Component Library
      </Title>

      <Text size="lg" c="dimmed" mb="xl">
        Modern React components built with Mantine UI for microfrontend architecture
      </Text>
    </div>

    <Group justify="center" gap="xs">
      <Badge variant="light" color="blue">
        React 18
      </Badge>
      <Badge variant="light" color="green">
        Mantine UI
      </Badge>
      <Badge variant="light" color="orange">
        TypeScript
      </Badge>
      <Badge variant="light" color="purple">
        Module Federation
      </Badge>
    </Group>

    <Card shadow="sm" padding="lg" radius="md" withBorder>
      <Stack gap="md">
        <Title order={3}>📚 What's in this Storybook?</Title>
        <Text>
          This component library contains reusable UI components designed for the CoreHub
          microfrontend ecosystem. Each component is built with Mantine UI and follows our design
          system guidelines.
        </Text>

        <Group gap="xs">
          <Button variant="light" size="xs">
            🎨 Design System
          </Button>
          <Button variant="light" size="xs">
            🔧 Shared Components
          </Button>
          <Button variant="light" size="xs">
            📖 Documentation
          </Button>
        </Group>
      </Stack>
    </Card>

    <Card shadow="sm" padding="lg" radius="md" withBorder>
      <Stack gap="md">
        <Title order={3}>🚀 Getting Started</Title>
        <Text>
          Browse the components in the sidebar to see interactive examples, documentation, and code
          snippets. Use the Controls tab to experiment with different props and configurations.
        </Text>
      </Stack>
    </Card>
  </Stack>
);

const meta: Meta<typeof Welcome> = {
  title: "CoreHub/Welcome",
  component: Welcome,
  parameters: {
    layout: "fullscreen",
    docs: {
      page: null,
    },
  },
};

export default meta;
type Story = StoryObj<typeof Welcome>;

export const Default: Story = {};
