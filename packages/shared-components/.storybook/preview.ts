import { MantineProvider } from "@mantine/core";
import type { Preview } from "@storybook/react";
import React from "react";
import "@mantine/core/styles.css";
import "@mantine/notifications/styles.css";

const preview: Preview = {
  parameters: {
    actions: { argTypesRegex: "^on[A-Z].*" },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    docs: {
      toc: true,
    },
    backgrounds: {
      default: "light",
      values: [
        {
          name: "light",
          value: "#ffffff",
        },
        {
          name: "dark",
          value: "#1a1b1e",
        },
      ],
    },
    layout: "centered",
  },
  decorators: [
    (Story: () => React.ReactElement) =>
      React.createElement(
        MantineProvider,
        { defaultColorScheme: "auto" },
        React.createElement("div", { style: { padding: "1rem" } }, React.createElement(Story))
      ),
  ],
  tags: ["autodocs"],
};

export default preview;
