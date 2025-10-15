import React from 'react';
import { Stack, Title, Text, Card, Group } from '@mantine/core';
import { useAppStore } from '@vtx5/shared-store';
import { WelcomeCard } from '@vtx5/shared-components';
import RemoteButton from './components/RemoteButton';

export default function App() {
  const { count } = useAppStore();

  return (
    <Stack gap="md">
      <WelcomeCard title="Remote 1 Application" />
      
      <Card>
        <Stack>
          <Title order={3}>Remote Features</Title>
          <Text>
            This is a remote microfrontend application. It shares state with the host
            application using Zustand.
          </Text>
          <Text size="sm" c="dimmed">
            Current shared count: {count}
          </Text>
          
          <Group>
            <RemoteButton />
          </Group>
        </Stack>
      </Card>
      
      <Card>
        <Stack>
          <Title order={4}>About Remote 1</Title>
          <Text size="sm">
            This remote application demonstrates:
          </Text>
          <ul>
            <li>Module Federation 2.0 with RSBuild</li>
            <li>Shared state management with Zustand</li>
            <li>Shared component library</li>
            <li>Independent deployment capability</li>
          </ul>
        </Stack>
      </Card>
    </Stack>
  );
}