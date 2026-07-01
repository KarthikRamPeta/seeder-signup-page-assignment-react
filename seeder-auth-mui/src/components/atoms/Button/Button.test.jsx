import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, test, expect, vi } from "vitest";

import Button from "./Button";

describe("Button Component", () => {
  test("should render the button with children", () => {
    render(<Button>Sign Up</Button>);

    expect(
      screen.getByRole("button", {
        name: /sign up/i,
      })
    ).toBeInTheDocument();
  });

  test("should display the correct button text", () => {
    render(<Button>Create Account</Button>);

    expect(
      screen.getByText("Create Account")
    ).toBeInTheDocument();
  });

  test("should call onClick when clicked", async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();

    render(
      <Button onClick={handleClick}>
        Submit
      </Button>
    );

    await user.click(
      screen.getByRole("button")
    );

    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  test("should not call onClick when disabled", () => {
    const handleClick = vi.fn();

    render(
      <Button
        onClick={handleClick}
        disabled
      >
        Submit
      </Button>
    );

    const button = screen.getByRole("button");

    expect(button).toBeDisabled();
    expect(handleClick).not.toHaveBeenCalled();
  });

  test("should render a disabled button", () => {
    render(
      <Button disabled>
        Disabled
      </Button>
    );

    expect(
      screen.getByRole("button")
    ).toBeDisabled();
  });

  test("should render an enabled button by default", () => {
    render(
      <Button>
        Enabled
      </Button>
    );

    expect(
      screen.getByRole("button")
    ).toBeEnabled();
  });

  test("should set the correct button type", () => {
    render(
      <Button type="submit">
        Submit
      </Button>
    );

    expect(
      screen.getByRole("button")
    ).toHaveAttribute("type", "submit");
  });

  test("should default button type to button", () => {
    render(
      <Button>
        Default
      </Button>
    );

    expect(
      screen.getByRole("button")
    ).toHaveAttribute("type", "button");
  });

  test("should render only one button", () => {
    render(
      <Button>
        Sign Up
      </Button>
    );

    expect(
      screen.getAllByRole("button")
    ).toHaveLength(1);
  });

  test("should match the snapshot", () => {
    const { container } = render(
      <Button>
        Snapshot
      </Button>
    );

    expect(container).toMatchSnapshot();
  });
});