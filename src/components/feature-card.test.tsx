import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { FeatureCard } from "./feature-card";

describe("FeatureCard", () => {
  it("renders the title and description", () => {
    render(<FeatureCard title="Fast" description="Builds in seconds." />);
    expect(screen.getByRole("heading", { name: "Fast" })).toBeInTheDocument();
    expect(screen.getByText("Builds in seconds.")).toBeInTheDocument();
  });

  it("renders the icon when given", () => {
    render(<FeatureCard title="Fast" description="Quick." icon="⚡" />);
    expect(screen.getByText("⚡")).toHaveAttribute("aria-hidden", "true");
  });
});
