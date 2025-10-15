import React from 'react';
import { Card, Stack, Title, Text, Progress, Badge, Group } from '@mantine/core';

export interface StatusCardProps {
  title: string;
  status: 'online' | 'offline' | 'loading' | 'error';
  description?: string;
  value?: number;
  maxValue?: number;
  showProgress?: boolean;
}

export function StatusCard({
  title,
  status,
  description,
  value,
  maxValue = 100,
  showProgress = false,
}: StatusCardProps) {
  const getStatusColor = () => {
    switch (status) {
      case 'online':
        return 'green';
      case 'offline':
        return 'gray';
      case 'loading':
        return 'blue';
      case 'error':
        return 'red';
      default:
        return 'gray';
    }
  };

  const getStatusLabel = () => {
    switch (status) {
      case 'online':
        return 'Online';
      case 'offline':
        return 'Offline';
      case 'loading':
        return 'Loading...';
      case 'error':
        return 'Error';
      default:
        return 'Unknown';
    }
  };

  return (
    <Card withBorder shadow="sm" p="md" radius="md">
      <Stack gap="sm">
        <Group justify="space-between" align="flex-start">
          <Title order={4}>{title}</Title>
          <Badge color={getStatusColor()} variant="light">
            {getStatusLabel()}
          </Badge>
        </Group>
        
        {description && (
          <Text size="sm" c="dimmed">
            {description}
          </Text>
        )}
        
        {showProgress && typeof value === 'number' && (
          <div>
            <Group justify="space-between" mb="xs">
              <Text size="sm" fw={500}>
                Progress
              </Text>
              <Text size="sm" c="dimmed">
                {value}/{maxValue}
              </Text>
            </Group>
            <Progress 
              value={(value / maxValue) * 100} 
              color={getStatusColor()}
              size="sm"
              radius="md"
            />
          </div>
        )}
      </Stack>
    </Card>
  );
}