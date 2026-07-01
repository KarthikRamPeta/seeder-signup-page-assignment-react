import { render, screen } from "@testing-library/react";
import { describe, test, expect, vi } from "vitest";

import SignupPage from "./SignupPage";

vi.mock("../../templates/AuthTemplate/AuthTemplate", () => ({
  default: () => (
    <div data-testid="auth-template">
      Auth Template
    </div>
  ),
}));

describe("SignupPage Component", () => {
  test("should render successfully", () => {
    render(<SignupPage />);

    expect(
      screen.getByTestId("auth-template")
    ).toBeInTheDocument();
  });

  test("should render AuthTemplate once", () => {
    render(<SignupPage />);

    expect(
      screen.getAllByTestId("auth-template")
    ).toHaveLength(1);
  });

  test("should display the AuthTemplate content", () => {
    render(<SignupPage />);

    expect(
      screen.getByText("Auth Template")
    ).toBeInTheDocument();
  });

  test("should match the snapshot", () => {
    const { container } = render(
      <SignupPage />
    );

    expect(container).toMatchSnapshot();
  });
});