import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { ActivityIndicator } from "./ActivityIndicator";
import { Button } from "@mui/material";

const meta: Meta<typeof ActivityIndicator> = {
  title: "Components/ActivityIndicator",
  component: ActivityIndicator,
  tags: ["autodocs"],
  argTypes: {
    status: {
      control: "select",
      options: ["loading", "error", "empty", "idle"],
    },
  },
};

export default meta;
type Story = StoryObj<typeof ActivityIndicator>;

export const Loading: Story = {
  args: {
    status: "loading",
    loading: <div>Loading your fruits…</div>,
    children: <div>Should not render in loading state</div>,
  },
};

export const Error: Story = {
  args: {
    status: "error",
    error: <div>Failed to load fruits.</div>,
    children: <div>Should not render in error state</div>,
  },
};

export const Empty: Story = {
  args: {
    status: "empty",
    empty: <div>No fruits available.</div>,
    children: <div>Should not render in empty state</div>,
  },
};

export const IdleWithData: Story = {
  render: () => (
    <ActivityIndicator status="idle">
      <ul>
        {["Apple", "Banana", "Cherry"].map((fruit) => (
          <li key={fruit}>{fruit}</li>
        ))}
      </ul>
    </ActivityIndicator>
  ),
};

export const Playground: Story = {
  render: () => {
    const [status, setStatus] = useState<
      "loading" | "error" | "empty" | "idle"
    >("loading");

    return (
      <div className="space-y-4">
        <ActivityIndicator
          status={status}
          loading={<div>Loading…</div>}
          error={<div>Something went wrong</div>}
          empty={<div>No fruits available</div>}
        >
          <ul>
            {["Apple", "Banana", "Grape"].map((fruit) => (
              <li key={fruit}>{fruit}</li>
            ))}
          </ul>
        </ActivityIndicator>

        <div className="flex gap-2">
          <Button onClick={() => setStatus("loading")}>Loading</Button>
          <Button onClick={() => setStatus("error")} variant="text">
            Error
          </Button>
          <Button onClick={() => setStatus("empty")} variant="text">
            Empty
          </Button>
          <Button onClick={() => setStatus("idle")}>Idle</Button>
        </div>
      </div>
    );
  },
};
