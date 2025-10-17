import { useAppStore } from "@corehub/shared-store";
import { Button } from "@mantine/core";
import { notifications } from "@mantine/notifications";
import React from "react";

export default function RemoteButton() {
  const { increment } = useAppStore();

  const handleClick = () => {
    increment();
    notifications.show({
      title: "Remote Action",
      message: "Count incremented from Remote 1!",
      color: "blue",
    });
  };

  return (
    <Button onClick={handleClick} variant="gradient" gradient={{ from: "blue", to: "cyan" }}>
      Increment from Remote 1
    </Button>
  );
}
