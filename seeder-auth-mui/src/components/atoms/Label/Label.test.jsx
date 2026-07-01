import { render, screen } from "@testing-library/react";
import { describe, test, expect } from "vitest";

import Label from "./Label";

describe("Label Component", () => {
  test("should render successfully", () => {
    render(
      <Label>
        Email Address
      </Label>
    );

    expect(
      screen.getByText("Email Address")
    ).toBeInTheDocument();
  });

  test("should render the label text", () => {
    render(
      <Label>
        Password
      </Label>
    );

    expect(
      screen.getByText("Password")
    ).toBeVisible();
  });

  test("should apply the htmlFor attribute", () => {
    render(
      <Label htmlFor="email">
        Email Address
      </Label>
    );

    expect(
      screen.getByText("Email Address")
    ).toHaveAttribute("for", "email");
  });

  test("should render without htmlFor", () => {
    render(
      <Label>
        Username
      </Label>
    );

    expect(
      screen.getByText("Username")
    ).toBeInTheDocument();
  });

  test("should render different label text", () => {
    render(
      <Label>
        Confirm Password
      </Label>
    );

    expect(
      screen.getByText("Confirm Password")
    ).toBeInTheDocument();
  });

  test("should render only one label", () => {
    render(
      <Label>
        Email
      </Label>
    );

    expect(
      screen.getAllByText("Email")
    ).toHaveLength(1);
  });

  test("should match the snapshot", () => {
    const { container } = render(
      <Label htmlFor="email">
        Email Address
      </Label>
    );

    expect(container).toMatchSnapshot();
  });
});