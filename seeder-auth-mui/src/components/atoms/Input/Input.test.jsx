import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, test, expect, vi } from "vitest";

import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";

import Input from "./Input";

describe("Input Component", () => {
  test("should render successfully", () => {
    render(<Input />);

    expect(
      screen.getByRole("textbox")
    ).toBeInTheDocument();
  });

  test("should render placeholder text", () => {
    render(
      <Input placeholder="Email Address" />
    );

    expect(
      screen.getByPlaceholderText("Email Address")
    ).toBeInTheDocument();
  });

  test("should render the initial value", () => {
    render(
      <Input value="john@example.com" />
    );

    expect(
      screen.getByDisplayValue("john@example.com")
    ).toBeInTheDocument();
  });

  test("should call onChange when typing", async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();

    render(
      <Input
        value=""
        onChange={handleChange}
        placeholder="Email"
      />
    );

    const input = screen.getByPlaceholderText("Email");

    await user.type(input, "hello");

    expect(handleChange).toHaveBeenCalled();
  });

  test("should render the start icon", () => {
    render(
      <Input
        startIcon={
          <EmailOutlinedIcon data-testid="start-icon" />
        }
      />
    );

    expect(
      screen.getByTestId("start-icon")
    ).toBeInTheDocument();
  });

  test("should render the end icon", () => {
    render(
      <Input
        endIcon={
          <VisibilityOutlinedIcon data-testid="end-icon" />
        }
      />
    );

    expect(
      screen.getByTestId("end-icon")
    ).toBeInTheDocument();
  });

  test("should render helper text", () => {
    render(
      <Input
        helperText="Invalid email"
      />
    );

    expect(
      screen.getByText("Invalid email")
    ).toBeInTheDocument();
  });

  test("should render error helper text", () => {
    render(
      <Input
        error
        helperText="Email is required"
      />
    );

    expect(
      screen.getByText("Email is required")
    ).toBeVisible();
  });

  test("should render a disabled input", () => {
    render(
      <Input disabled />
    );

    expect(
      screen.getByRole("textbox")
    ).toBeDisabled();
  });

  test("should render an enabled input by default", () => {
    render(<Input />);

    expect(
      screen.getByRole("textbox")
    ).toBeEnabled();
  });

  test("should render a password input", () => {
    render(
      <Input
        type="password"
      />
    );

    expect(
      screen.getByDisplayValue("")
    ).toHaveAttribute(
      "type",
      "password"
    );
  });

  test("should accept id and name props", () => {
    render(
      <Input
        id="email"
        name="email"
      />
    );

    const input = screen.getByRole("textbox");

    expect(input).toHaveAttribute(
      "id",
      "email"
    );

    expect(input).toHaveAttribute(
      "name",
      "email"
    );
  });

  test("should match the snapshot", () => {
    const { container } = render(
      <Input
        placeholder="Email"
      />
    );

    expect(container).toMatchSnapshot();
  });
});