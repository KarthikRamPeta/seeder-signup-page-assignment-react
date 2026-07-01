import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, test, expect, vi } from "vitest";

import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";

import FormField from "./FormField";

describe("FormField Component", () => {
  test("should render successfully", () => {
    render(<FormField />);

    expect(
      screen.getByRole("textbox")
    ).toBeInTheDocument();
  });

  test("should render the label when provided", () => {
    render(
      <FormField
        id="email"
        label="Email Address"
      />
    );

    expect(
      screen.getByText("Email Address")
    ).toBeInTheDocument();
  });

  test("should not render the label when it is not provided", () => {
    render(<FormField />);

    expect(
      screen.queryByText("Email Address")
    ).not.toBeInTheDocument();
  });

  test("should render the placeholder", () => {
    render(
      <FormField
        placeholder="Enter your email"
      />
    );

    expect(
      screen.getByPlaceholderText("Enter your email")
    ).toBeInTheDocument();
  });

  test("should render the initial value", () => {
    render(
      <FormField
        value="john@example.com"
      />
    );

    expect(
      screen.getByDisplayValue("john@example.com")
    ).toBeInTheDocument();
  });

  test("should call onChange when typing", async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();

    render(
      <FormField
        placeholder="Email"
        value=""
        onChange={handleChange}
      />
    );

    await user.type(
      screen.getByPlaceholderText("Email"),
      "hello"
    );

    expect(handleChange).toHaveBeenCalled();
  });

  test("should render the start icon", () => {
    render(
      <FormField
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
      <FormField
        endIcon={
          <VisibilityOutlinedIcon data-testid="end-icon" />
        }
      />
    );

    expect(
      screen.getByTestId("end-icon")
    ).toBeInTheDocument();
  });

  test("should render the error message", () => {
    render(
      <FormField
        error="Email is required"
      />
    );

    expect(
      screen.getByText("Email is required")
    ).toBeInTheDocument();
  });

  test("should render a disabled input", () => {
    render(
      <FormField
        disabled
      />
    );

    expect(
      screen.getByRole("textbox")
    ).toBeDisabled();
  });

  test("should render a password input", () => {
    render(
      <FormField
        type="password"
        placeholder="Password"
      />
    );

    expect(
      screen.getByPlaceholderText("Password")
    ).toHaveAttribute(
      "type",
      "password"
    );
  });

  test("should pass id and name to the input", () => {
    render(
      <FormField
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
      <FormField
        id="email"
        label="Email"
        placeholder="Enter email"
      />
    );

    expect(container).toMatchSnapshot();
  });
});