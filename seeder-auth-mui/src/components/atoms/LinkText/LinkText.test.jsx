import { render, screen } from "@testing-library/react";
import { describe, test, expect } from "vitest";

import LinkText from "./LinkText";

describe("LinkText Component", () => {
  test("should render successfully", () => {
    render(
      <LinkText>
        Login
      </LinkText>
    );

    expect(
      screen.getByRole("link")
    ).toBeInTheDocument();
  });

  test("should render the link text", () => {
    render(
      <LinkText>
        Forgot Password?
      </LinkText>
    );

    expect(
      screen.getByText("Forgot Password?")
    ).toBeInTheDocument();
  });

  test("should use the default href when none is provided", () => {
    render(
      <LinkText>
        Login
      </LinkText>
    );

    expect(
      screen.getByRole("link")
    ).toHaveAttribute("href", "#");
  });

  test("should render a custom href", () => {
    render(
      <LinkText href="/signup">
        Create Account
      </LinkText>
    );

    expect(
      screen.getByRole("link")
    ).toHaveAttribute("href", "/signup");
  });

  test("should render only one link", () => {
    render(
      <LinkText href="/login">
        Login
      </LinkText>
    );

    expect(
      screen.getAllByRole("link")
    ).toHaveLength(1);
  });

  test("should render different link text", () => {
    render(
      <LinkText href="/forgot-password">
        Forgot Password?
      </LinkText>
    );

    expect(
      screen.getByRole("link", {
        name: /forgot password/i,
      })
    ).toBeInTheDocument();
  });

  test("should be visible to the user", () => {
    render(
      <LinkText>
        Login
      </LinkText>
    );

    expect(
      screen.getByRole("link")
    ).toBeVisible();
  });

  test("should match the snapshot", () => {
    const { container } = render(
      <LinkText href="/login">
        Login
      </LinkText>
    );

    expect(container).toMatchSnapshot();
  });
});