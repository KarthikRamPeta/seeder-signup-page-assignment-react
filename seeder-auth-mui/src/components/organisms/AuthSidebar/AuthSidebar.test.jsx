import { render, screen } from "@testing-library/react";
import { describe, test, expect } from "vitest";

import AuthSidebar from "./AuthSidebar";

describe("AuthSidebar Component", () => {
  test("should render successfully", () => {
    render(<AuthSidebar />);

    expect(
      screen.getByText("Seeder")
    ).toBeInTheDocument();
  });

  test("should render the logo", () => {
    render(<AuthSidebar />);

    expect(
      screen.getByRole("img", {
        name: /seeder/i,
      })
    ).toBeInTheDocument();
  });

  test("should render the logo text", () => {
    render(<AuthSidebar />);

    expect(
      screen.getByText("Seeder")
    ).toBeVisible();
  });

  test("should render exactly one logo image", () => {
    render(<AuthSidebar />);

    expect(
      screen.getAllByRole("img")
    ).toHaveLength(1);
  });

  test("should render exactly one heading", () => {
    render(<AuthSidebar />);

    expect(
      screen.getAllByRole("heading")
    ).toHaveLength(1);
  });

  test("should contain the logo within the sidebar", () => {
    render(<AuthSidebar />);

    const image = screen.getByRole("img", {
      name: /seeder/i,
    });

    expect(image.closest("div")).toBeInTheDocument();
  });

  test("should match the snapshot", () => {
    const { container } = render(
      <AuthSidebar />
    );

    expect(container).toMatchSnapshot();
  });
});