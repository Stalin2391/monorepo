import React, { Suspense } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import {
  AppShell,
  Title,
  Group,
  Button,
  Stack,
  Text,
  Container,
  LoadingOverlay,
} from '@mantine/core';
import { useAppStore } from '@vtx5/shared-store';
import { WelcomeCard } from '@vtx5/shared-components';

// Lazy load the remote module
const Remote1Component = React.lazy(() =>
  import('remote1/App').catch(() => ({
    default: () => (
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        <Text c="dimmed">Remote 1 is not available</Text>
      </div>
    ),
  }))
);

export default function App() {
  const { count, increment, decrement, reset } = useAppStore();

  return (
    <AppShell
      header={{ height: 60 }}
      navbar={{ width: 300, breakpoint: 'sm' }}
      padding="md"
    >
      <AppShell.Header>
        <Group h="100%" px="md" justify="space-between">
          <Title order={3}>VTX5 Host Application</Title>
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
        </Group>
      </AppShell.Header>

      <AppShell.Navbar p="md">
        <Stack>
          <Title order={4}>Navigation</Title>
          <Button component={Link} to="/" variant="subtle" justify="flex-start">
            Home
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
                  <WelcomeCard title="Welcome to VTX5 Host" />
                  <Text>
                    This is the host application in a microfrontend architecture using
                    RSBuild and Module Federation 2.0.
                  </Text>
                </Stack>
              }
            />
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