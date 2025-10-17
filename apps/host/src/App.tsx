import { WelcomeCard } from "@corehub/shared-components";
import { useAppStore } from "@corehub/shared-store";
import {
  AppShell,
  Button,
  Container,
  Group,
  LoadingOverlay,
  Stack,
  Text,
  Title,
} from "@mantine/core";
import React, { Suspense } from "react";
import { Link, Route, Routes } from "react-router-dom";
import { ThemeSwitcher } from "./components/ThemeSwitcher";
import { CSSThemeDemo } from "./pages/CSSThemeDemo";
import { ThemeDemo } from "./pages/ThemeDemo";

// Lazy load the remote module
const Remote1Component = React.lazy(() =>
  import("remote1/App").catch(() => ({
    default: () => (
      <div style={{ padding: "2rem", textAlign: "center" }}>
        <Text c="dimmed">Remote 1 is not available</Text>
      </div>
    ),
  }))
);

export default function App() {
  const { count, increment, decrement, reset } = useAppStore();

  return (
    <AppShell header={{ height: 60 }} navbar={{ width: 300, breakpoint: "sm" }} padding="md">
      <AppShell.Header>
        <Group h="100%" px="md" justify="space-between">
          <Title order={3}>CoreHub Host Application</Title>
          <Group>
            <Group>
              <Text size="sm">Count: {count}</Text>
              <Button size="xs" onClick={increment}>
                +
              </Button>
              <Button size="xs" onClick={decrement}>
                -
              </Button>
              <Button size="xs" onClick={reset} variant="outline">
                Reset
              </Button>
            </Group>
            <ThemeSwitcher />
          </Group>
        </Group>
      </AppShell.Header>

      <AppShell.Navbar p="md">
        <Stack>
          <Title order={4}>Navigation</Title>
          <Button component={Link} to="/" variant="subtle" justify="flex-start">
            Home
          </Button>
          <Button component={Link} to="/themes" variant="subtle" justify="flex-start">
            Mantine Theme Demo
          </Button>
          <Button component={Link} to="/css-themes" variant="subtle" justify="flex-start">
            CSS Variables Demo
          </Button>
          <Button component={Link} to="/remote1" variant="subtle" justify="flex-start">
            Remote 1
          </Button>
        </Stack>
      </AppShell.Navbar>

      <AppShell.Main>
        <Container size="lg">
          <Routes>
            <Route
              path="/"
              element={
                <Stack>
                  <WelcomeCard title="Welcome to CoreHub Host" />
                  <Text>
                    This is the host application in a microfrontend architecture using RSBuild and
                    Module Federation 2.0.
                  </Text>
                </Stack>
              }
            />
            <Route path="/themes" element={<ThemeDemo />} />
            <Route path="/css-themes" element={<CSSThemeDemo />} />
            <Route
              path="/remote1/*"
              element={
                <Suspense fallback={<LoadingOverlay visible />}>
                  <Remote1Component />
                </Suspense>
              }
            />
          </Routes>
        </Container>
      </AppShell.Main>
    </AppShell>
  );
}
