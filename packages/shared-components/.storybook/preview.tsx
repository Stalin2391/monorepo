import { MantineProvider } from "@mantine/core";
import type { Preview } from "@storybook/react";
import React from "react";

import "@mantine/core/styles.css";

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    docs: {
      theme: {
        base: "light",
        brandTitle: "CoreHub Component Library",
      },
    },
  },
  decorators: [
    (Story) => (
      <MantineProvider>
        <div style={{ padding: "2rem" }}>
          <Story />
        </div>
      </MantineProvider>
    ),
  ],
};

export default preview;
