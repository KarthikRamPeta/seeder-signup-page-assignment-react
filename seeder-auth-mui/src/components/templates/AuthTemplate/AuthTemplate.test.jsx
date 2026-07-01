import { render, screen } from "@testing-library/react";
import { describe, test, expect, vi } from "vitest";

import AuthTemplate from "./AuthTemplate";

vi.mock("../../organisms/AuthSidebar/AuthSidebar", () => ({
  default: () => (
    <div data-testid="auth-sidebar">
      Sidebar
    </div>
  ),
}));

vi.mock("../../organisms/SignupForm/SignupForm", () => ({
  default: () => (
    <div data-testid="signup-form">
      Signup Form
    </div>
  ),
}));

describe("AuthTemplate Component", () => {
  test("should render successfully", () => {
    render(<AuthTemplate />);

    expect(
      screen.getByTestId("auth-sidebar")
    ).toBeInTheDocument();

    expect(
      screen.getByTestId("signup-form")
    ).toBeInTheDocument();
  });

  test("should render AuthSidebar once", () => {
    render(<AuthTemplate />);

    expect(
      screen.getAllByTestId("auth-sidebar")
    ).toHaveLength(1);
  });

  test("should render SignupForm once", () => {
    render(<AuthTemplate />);

    expect(
      screen.getAllByTestId("signup-form")
    ).toHaveLength(1);
  });

  test("should display the mocked child components", () => {
    render(<AuthTemplate />);

    expect(
      screen.getByText("Sidebar")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Signup Form")
    ).toBeInTheDocument();
  });

  test("should match the snapshot", () => {
    const { container } = render(
      <AuthTemplate />
    );

    expect(container).toMatchSnapshot();
  });
});