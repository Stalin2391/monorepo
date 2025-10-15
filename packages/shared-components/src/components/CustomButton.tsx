import React from 'react';
import { Button, ButtonProps } from '@mantine/core';

export interface CustomButtonProps extends Omit<ButtonProps, 'variant'> {
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'danger';
  icon?: React.ReactNode;
  loading?: boolean;
  children?: React.ReactNode;
}

export function CustomButton({
  children,
  variant = 'primary',
  icon,
  loading = false,
  ...props
}: CustomButtonProps) {
  const getVariantProps = () => {
    switch (variant) {
      case 'primary':
        return { color: 'blue', variant: 'filled' as const };
      case 'secondary':
        return { color: 'gray', variant: 'outline' as const };
      case 'success':
        return { color: 'green', variant: 'filled' as const };
      case 'warning':
        return { color: 'yellow', variant: 'filled' as const };
      case 'danger':
        return { color: 'red', variant: 'filled' as const };
      default:
        return { color: 'blue', variant: 'filled' as const };
    }
  };

  const variantProps = getVariantProps();

  return (
    <Button
      {...variantProps}
      {...props}
      loading={loading}
      leftSection={icon}
    >
      {children}
    </Button>
  );
}