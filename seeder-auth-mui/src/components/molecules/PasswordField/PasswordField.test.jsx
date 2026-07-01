import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, test, expect, vi } from "vitest";

import PasswordField from "./PasswordField";

describe("PasswordField Component", () => {
  test("should render successfully", () => {
    render(<PasswordField />);

    expect(
      screen.getByPlaceholderText("Password")
    ).toBeInTheDocument();
  });

  test("should render a password input by default", () => {
    render(<PasswordField />);

    expect(
      screen.getByPlaceholderText("Password")
    ).toHaveAttribute("type", "password");
  });

  test("should toggle password visibility", async () => {
    const user = userEvent.setup();

    render(<PasswordField />);

    const input =
      screen.getByPlaceholderText("Password");

    const toggleButton =
      screen.getByRole("button", {
        name: /toggle password/i,
      });

    expect(input).toHaveAttribute(
      "type",
      "password"
    );

    await user.click(toggleButton);

    expect(input).toHaveAttribute(
      "type",
      "text"
    );
  });

  test("should toggle the password back to hidden", async () => {
    const user = userEvent.setup();

    render(<PasswordField />);

    const input =
      screen.getByPlaceholderText("Password");

    const toggleButton =
      screen.getByRole("button", {
        name: /toggle password/i,
      });

    await user.click(toggleButton);

    expect(input).toHaveAttribute(
      "type",
      "text"
    );

    await user.click(toggleButton);

    expect(input).toHaveAttribute(
      "type",
      "password"
    );
  });

  test("should call onChange when typing", async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();

    render(
      <PasswordField
        value=""
        onChange={handleChange}
      />
    );

    const input =
      screen.getByPlaceholderText("Password");

    await user.type(input, "Password123");

    expect(handleChange).toHaveBeenCalled();
  });

  test("should render the error message", () => {
    render(
      <PasswordField
        error="Password is required"
      />
    );

    expect(
      screen.getByText("Password is required")
    ).toBeInTheDocument();
  });

  test("should render the toggle button", () => {
    render(<PasswordField />);

    expect(
      screen.getByRole("button", {
        name: /toggle password/i,
      })
    ).toBeInTheDocument();
  });

  test("should render only one password input", () => {
    render(<PasswordField />);

    expect(
      screen.getAllByPlaceholderText("Password")
    ).toHaveLength(1);
  });

  test("should match the snapshot", () => {
    const { container } = render(
      <PasswordField />
    );

    expect(container).toMatchSnapshot();
  });
});