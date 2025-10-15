import React from 'react';
import { Card, Title, Text, Group, Badge, Stack } from '@mantine/core';

export interface WelcomeCardProps {
  title?: string;
  subtitle?: string;
  description?: string;
  variant?: 'default' | 'gradient' | 'filled';
  size?: 'sm' | 'md' | 'lg';
}

export function WelcomeCard({
  title = 'Welcome!',
  subtitle,
  description = 'This is a shared component from the VTX5 component library.',
  variant = 'default',
  size = 'md',
}: WelcomeCardProps) {
  const cardProps = {
    default: { withBorder: true, shadow: 'sm' },
    gradient: { 
      withBorder: false, 
      bg: 'linear-gradient(45deg, var(--mantine-color-blue-6), var(--mantine-color-cyan-4))' 
    },
    filled: { withBorder: false, bg: 'var(--mantine-color-gray-1)' },
  }[variant];

  const padding = {
    sm: 'sm',
    md: 'md',
    lg: 'xl',
  }[size];

  return (
    <Card {...cardProps} p={padding} radius="md">
      <Stack gap="sm">
        <Group justify="space-between" align="flex-start">
          <div>
            <Title 
              order={2} 
              size={size === 'lg' ? 'h2' : size === 'md' ? 'h3' : 'h4'}
              c={variant === 'gradient' ? 'white' : undefined}
            >
              {title}
            </Title>
            {subtitle && (
              <Text 
                size={size === 'lg' ? 'lg' : 'md'} 
                c={variant === 'gradient' ? 'white' : 'dimmed'} 
                mt="xs"
              >
                {subtitle}
              </Text>
            )}
          </div>
          <Badge 
            variant={variant === 'gradient' ? 'white' : 'light'} 
            size={size === 'lg' ? 'lg' : 'sm'}
          >
            VTX5
          </Badge>
        </Group>
        
        <Text 
          size={size === 'lg' ? 'md' : 'sm'} 
          c={variant === 'gradient' ? 'white' : undefined}
        >
          {description}
        </Text>
      </Stack>
    </Card>
  );
}