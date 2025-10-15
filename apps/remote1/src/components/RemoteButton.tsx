import React from 'react';
import { Button } from '@mantine/core';
import { useAppStore } from '@vtx5/shared-store';
import { notifications } from '@mantine/notifications';

export default function RemoteButton() {
  const { increment } = useAppStore();

  const handleClick = () => {
    increment();
    notifications.show({
      title: 'Remote Action',
      message: 'Count incremented from Remote 1!',
      color: 'blue',
    });
  };

  return (
    <Button onClick={handleClick} variant="gradient" gradient={{ from: 'blue', to: 'cyan' }}>
      Increment from Remote 1
    </Button>
  );
}