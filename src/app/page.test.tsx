import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { siteConfig } from "@/config/site";
import { features } from "@/lib/features";

import Home from "./page";

describe("Home page", () => {
  it("shows the main heading", () => {
    render(<Home />);
    expect(
      screen.getByRole("heading", { level: 1, name: /next\.js app/i }),
    ).toBeInTheDocument();
  });

  it("links to the template and the repository", () => {
    render(<Home />);
    expect(
      screen.getByRole("link", { name: "Use this template" }),
    ).toHaveAttribute("href", siteConfig.links.template);
    expect(
      screen.getByRole("link", { name: "View on GitHub" }),
    ).toHaveAttribute("href", siteConfig.links.github);
  });

  it("lists every feature", () => {
    render(<Home />);
    for (const feature of features) {
      expect(
        screen.getByRole("heading", { level: 3, name: feature.title }),
      ).toBeInTheDocument();
    }
  });
});
