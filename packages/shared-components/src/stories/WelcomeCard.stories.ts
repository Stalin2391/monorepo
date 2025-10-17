import type { Meta, StoryObj } from "@storybook/react";
import { WelcomeCard } from "../components/WelcomeCard";

const meta: Meta<typeof WelcomeCard> = {
  title: "Components/WelcomeCard",
  component: WelcomeCard,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "gradient", "filled"],
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: "Welcome to CoreHub",
    subtitle: "Microfrontend Architecture",
    description:
      "This is a shared component from the CoreHub component library showcasing our design system.",
  },
};

export const Gradient: Story = {
  args: {
    title: "Gradient Style",
    subtitle: "Beautiful gradients",
    description: "This card uses a gradient background for a modern look.",
    variant: "gradient",
  },
};

export const Large: Story = {
  args: {
    title: "Large Card",
    subtitle: "Bigger is better",
    description: "This card uses the large size variant.",
    size: "lg",
  },
};

export const Small: Story = {
  args: {
    title: "Small Card",
    description: "Compact version of the welcome card.",
    size: "sm",
  },
};
