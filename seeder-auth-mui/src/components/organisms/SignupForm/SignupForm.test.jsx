import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, test, expect, vi, beforeEach } from "vitest";

import SignupForm from "./SignupForm";

import { validateSignup } from "../../../utils/validation";

vi.mock("../../../utils/validation", () => ({
  validateSignup: vi.fn(),
}));

describe("SignupForm Component", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test("should render successfully", () => {
    render(<SignupForm />);

    expect(
      screen.getByRole("heading", {
        name: /sign up/i,
      })
    ).toBeInTheDocument();
  });

  test("should render all input fields", () => {
    render(<SignupForm />);

    expect(
      screen.getByPlaceholderText(/your name/i)
    ).toBeInTheDocument();

    expect(
      screen.getByPlaceholderText(/email address/i)
    ).toBeInTheDocument();

    expect(
      screen.getByPlaceholderText(/password/i)
    ).toBeInTheDocument();
  });

  test("should render the signup button", () => {
    render(<SignupForm />);

    expect(
      screen.getByRole("button", {
        name: /sign up/i,
      })
    ).toBeInTheDocument();
  });

  test("should render the divider", () => {
    render(<SignupForm />);

    expect(
      screen.getByText("Or")
    ).toBeInTheDocument();
  });

  test("should render the social login buttons", () => {
    render(<SignupForm />);

    expect(
      screen.getByRole("button", {
        name: /google/i,
      })
    ).toBeInTheDocument();

    expect(
      screen.getByRole("button", {
        name: /stripe/i,
      })
    ).toBeInTheDocument();

    expect(
      screen.getByRole("button", {
        name: /xero/i,
      })
    ).toBeInTheDocument();
  });

  test("should render the login link", () => {
    render(<SignupForm />);

    expect(
      screen.getByRole("link", {
        name: /login/i,
      })
    ).toBeInTheDocument();
  });

  test("should allow typing into the form fields", async () => {
    const user = userEvent.setup();

    render(<SignupForm />);

    await user.type(
      screen.getByPlaceholderText(/your name/i),
      "John Doe"
    );

    await user.type(
      screen.getByPlaceholderText(/email address/i),
      "john@test.com"
    );

    await user.type(
      screen.getByPlaceholderText(/password/i),
      "Password123"
    );

    expect(
      screen.getByDisplayValue("John Doe")
    ).toBeInTheDocument();

    expect(
      screen.getByDisplayValue("john@test.com")
    ).toBeInTheDocument();

    expect(
      screen.getByDisplayValue("Password123")
    ).toBeInTheDocument();
  });

  test("should display validation errors", async () => {
    const user = userEvent.setup();

    validateSignup.mockReturnValue({
      name: "Name is required",
      email: "Email is required",
      password: "Password is required",
    });

    render(<SignupForm />);

    await user.click(
      screen.getByRole("button", {
        name: /sign up/i,
      })
    );

    expect(
      screen.getByText("Name is required")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Email is required")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Password is required")
    ).toBeInTheDocument();
  });

  test("should submit the form successfully", async () => {
    const user = userEvent.setup();

    validateSignup.mockReturnValue({});

    render(<SignupForm />);

    await user.type(
      screen.getByPlaceholderText(/your name/i),
      "John"
    );

    await user.type(
      screen.getByPlaceholderText(/email address/i),
      "john@test.com"
    );

    await user.type(
      screen.getByPlaceholderText(/password/i),
      "Password123"
    );

    await user.click(
      screen.getByRole("button", {
        name: /sign up/i,
      })
    );

    expect(
      screen.getByText(/account created/i)
    ).toBeInTheDocument();
  });

  test("should allow creating another account", async () => {
    const user = userEvent.setup();

    validateSignup.mockReturnValue({});

    render(<SignupForm />);

    await user.type(
      screen.getByPlaceholderText(/your name/i),
      "John"
    );

    await user.type(
      screen.getByPlaceholderText(/email address/i),
      "john@test.com"
    );

    await user.type(
      screen.getByPlaceholderText(/password/i),
      "Password123"
    );

    await user.click(
      screen.getByRole("button", {
        name: /sign up/i,
      })
    );

    await user.click(
      screen.getByRole("button", {
        name: /create another account/i,
      })
    );

    expect(
      screen.getByRole("heading", {
        name: /sign up/i,
      })
    ).toBeInTheDocument();
  });

  test("should match the snapshot", () => {
    const { container } = render(
      <SignupForm />
    );

    expect(container).toMatchSnapshot();
  });
});