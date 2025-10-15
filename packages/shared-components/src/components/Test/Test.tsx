import { Box } from "@mantine/core";
import type React from "react";

export interface TestProps {
  children?: React.ReactNode;
  className?: string;
}

export function Test({ children, className, ...props }: TestProps) {
  return (
    <Box data-testid="test" className={className} {...props}>
      {children || "Test Component"}
    </Box>
  );
}

export default Test;
