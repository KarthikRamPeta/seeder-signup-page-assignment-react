import { render, screen } from "@testing-library/react";
import { describe, test, expect } from "vitest";

import SocialLoginGroup from "./SocialLoginGroup";

describe("SocialLoginGroup Component", () => {
  test("should render successfully", () => {
    render(<SocialLoginGroup />);

    expect(
      screen.getByRole("button", {
        name: /google/i,
      })
    ).toBeInTheDocument();
  });

  test("should render the Google button", () => {
    render(<SocialLoginGroup />);

    expect(
      screen.getByRole("button", {
        name: /google/i,
      })
    ).toBeInTheDocument();
  });

  test("should render the Stripe button", () => {
    render(<SocialLoginGroup />);

    expect(
      screen.getByRole("button", {
        name: /stripe/i,
      })
    ).toBeInTheDocument();
  });

  test("should render the Xero button", () => {
    render(<SocialLoginGroup />);

    expect(
      screen.getByRole("button", {
        name: /xero/i,
      })
    ).toBeInTheDocument();
  });

  test("should render exactly three social buttons", () => {
    render(<SocialLoginGroup />);

    expect(
      screen.getAllByRole("button")
    ).toHaveLength(3);
  });

  test("should render all provider names", () => {
    render(<SocialLoginGroup />);

    expect(
      screen.getByText("Google")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Stripe")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Xero")
    ).toBeInTheDocument();
  });

  test("should render the provider images", () => {
    render(<SocialLoginGroup />);

    expect(
      screen.getByAltText("Google")
    ).toBeInTheDocument();

    expect(
      screen.getByAltText("Stripe")
    ).toBeInTheDocument();

    expect(
      screen.getByAltText("Xero")
    ).toBeInTheDocument();
  });

  test("should match the snapshot", () => {
    const { container } = render(
      <SocialLoginGroup />
    );

    expect(container).toMatchSnapshot();
  });
});