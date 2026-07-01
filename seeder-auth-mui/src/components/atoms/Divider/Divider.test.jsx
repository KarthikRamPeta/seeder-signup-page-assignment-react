import { render, screen } from "@testing-library/react";
import { describe, test, expect } from "vitest";

import Divider from "./Divider";

describe("Divider Component", () => {
  test("should render successfully", () => {
    render(<Divider />);

    expect(
      screen.getByText("Or")
    ).toBeInTheDocument();
  });

  test("should render the default text", () => {
    render(<Divider />);

    expect(
      screen.getByText("Or")
    ).toBeVisible();
  });

  test("should render custom text", () => {
    render(
      <Divider text="Continue With" />
    );

    expect(
      screen.getByText("Continue With")
    ).toBeInTheDocument();
  });

  test("should not render the default text when custom text is provided", () => {
    render(
      <Divider text="Login With" />
    );

    expect(
      screen.queryByText("Or")
    ).not.toBeInTheDocument();
  });

  test("should render exactly one divider element", () => {
    render(<Divider />);

    expect(
      screen.getAllByRole("separator")
    ).toHaveLength(1);
  });

  test("should have the separator role", () => {
    render(<Divider />);

    expect(
      screen.getByRole("separator")
    ).toBeInTheDocument();
  });

  test("should match the snapshot", () => {
    const { container } = render(<Divider />);

    expect(container).toMatchSnapshot();
  });
});