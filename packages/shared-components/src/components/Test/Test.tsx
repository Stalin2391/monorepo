import React from 'react';
import { Box } from '@mantine/core';

export interface TestProps {
  children?: React.ReactNode;
  className?: string;
}

export function Test({ children, className, ...props }: TestProps) {
  return (
    <Box 
      data-testid="test" 
      className={className} 
      {...props}
    >
      {children || 'Test Component'}
    </Box>
  );
}

export default Test;
export default Test;