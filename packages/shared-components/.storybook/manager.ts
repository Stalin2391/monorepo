import { addons } from "@storybook/manager-api";
import { create } from "@storybook/theming";

const vtx5Theme = create({
  base: "light",

  // Brand
  brandTitle: "CoreHub Components",
  brandUrl: "/",
  brandTarget: "_self",
  brandImage: "./corehub-logo.svg",

  // Colors
  colorPrimary: "#228be6",
  colorSecondary: "#228be6",

  // UI
  appBg: "#ffffff",
  appContentBg: "#ffffff",
  appBorderColor: "#e9ecef",
  appBorderRadius: 4,

  // Typography
  fontBase: '"Inter", -apple-system, BlinkMacSystemFont, sans-serif',
  fontCode: '"JetBrains Mono", Monaco, Consolas, monospace',

  // Toolbar
  barTextColor: "#495057",
  barSelectedColor: "#228be6",
  barBg: "#ffffff",

  // Form
  inputBg: "#ffffff",
  inputBorder: "#ced4da",
  inputTextColor: "#212529",
  inputBorderRadius: 4,
});

addons.setConfig({
  theme: vtx5Theme,
});
