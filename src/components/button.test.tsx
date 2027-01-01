import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { Button, ButtonLink, buttonVariants } from "./button";

describe("buttonVariants", () => {
  it("uses the primary variant and medium size by default", () => {
    const classes = buttonVariants();
    expect(classes).toContain("bg-foreground");
    expect(classes).toContain("h-11");
  });

  it("applies the chosen variant, size and extra classes", () => {
    const classes = buttonVariants({
      variant: "secondary",
      size: "lg",
      className: "w-full",
    });
    expect(classes).toContain("border");
    expect(classes).toContain("h-12");
    expect(classes).toContain("w-full");
  });

  it("supports the ghost variant and small size", () => {
    const classes = buttonVariants({ variant: "ghost", size: "sm" });
    expect(classes).toContain("h-9");
    expect(classes).not.toContain("border");
  });
});

describe("Button", () => {
  it("renders a button with type=button by default", () => {
    render(<Button>Save</Button>);
    expect(screen.getByRole("button", { name: "Save" })).toHaveAttribute(
      "type",
      "button",
    );
  });

  it("calls onClick when pressed", async () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Save</Button>);
    await userEvent.click(screen.getByRole("button", { name: "Save" }));
    expect(onClick).toHaveBeenCalledOnce();
  });

  it("does not call onClick when disabled", async () => {
    const onClick = vi.fn();
    render(
      <Button onClick={onClick} disabled>
        Save
      </Button>,
    );
    await userEvent.click(screen.getByRole("button", { name: "Save" }));
    expect(onClick).not.toHaveBeenCalled();
  });
});

describe("ButtonLink", () => {
  it("renders a link with button styles", () => {
    render(
      <ButtonLink href="/docs" variant="secondary">
        Docs
      </ButtonLink>,
    );
    const link = screen.getByRole("link", { name: "Docs" });
    expect(link).toHaveAttribute("href", "/docs");
    expect(link.className).toContain("border");
  });
});
