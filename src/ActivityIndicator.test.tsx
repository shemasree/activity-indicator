import { render, screen } from "@testing-library/react";
import { ActivityIndicator } from "./ActivityIndicator";

describe("ActivityIndicator", () => {
  it("renders idle content", () => {
    render(
      <ActivityIndicator status="idle">
        <div>Loaded</div>
      </ActivityIndicator>
    );

    expect(screen.getByText("Loaded")).toBeInTheDocument();
  });

  it("renders loading state", () => {
    render(
      <ActivityIndicator
        status="loading"
        loading={<div>Loading...</div>}
      >
        <div>✅ Loaded</div>
      </ActivityIndicator>
    );

    expect(screen.getByText("Loading...")).toBeInTheDocument();
  });

  it("renders error state", () => {
    render(
      <ActivityIndicator
        status="error"
        error={<div>Error occurred</div>}
      >
        <div>Loaded</div>
      </ActivityIndicator>
    );

    expect(screen.getByText("Error occurred")).toBeInTheDocument();
  });

  it("renders empty state", () => {
    render(
      <ActivityIndicator
        status="empty"
        empty={<div>Nothing found</div>}
      >
        <div>Loaded</div>
      </ActivityIndicator>
    );

    expect(screen.getByText("Nothing found")).toBeInTheDocument();
  });
});
