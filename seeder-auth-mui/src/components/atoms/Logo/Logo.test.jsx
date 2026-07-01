import { render, screen } from "@testing-library/react";
import { describe, test, expect } from "vitest";

import Logo from "./Logo";

describe("Logo Component", () => {
  test("should render successfully", () => {
    render(<Logo />);

    expect(
      screen.getByText("Seeder")
    ).toBeInTheDocument();
  });

  test("should render the logo text", () => {
    render(<Logo />);

    expect(
      screen.getByRole("heading", {
        name: /seeder/i,
      })
    ).toBeInTheDocument();
  });

  test("should render the logo image", () => {
    render(<Logo />);

    expect(
      screen.getByAltText("Seeder")
    ).toBeInTheDocument();
  });

  test("should render the logo image with the correct alt text", () => {
    render(<Logo />);

    expect(
      screen.getByRole("img", {
        name: /seeder/i,
      })
    ).toHaveAttribute("alt", "Seeder");
  });

  test("should render the logo image with a source attribute", () => {
    render(<Logo />);

    const image = screen.getByRole("img", {
      name: /seeder/i,
    });

    expect(image).toHaveAttribute("src");
  });

  test("should render exactly one image", () => {
    render(<Logo />);

    expect(
      screen.getAllByRole("img")
    ).toHaveLength(1);
  });

  test("should render exactly one heading", () => {
    render(<Logo />);

    expect(
      screen.getAllByRole("heading")
    ).toHaveLength(1);
  });

  test("should make the logo visible", () => {
    render(<Logo />);

    expect(
      screen.getByText("Seeder")
    ).toBeVisible();

    expect(
      screen.getByRole("img")
    ).toBeVisible();
  });

  test("should match the snapshot", () => {
    const { container } = render(<Logo />);

    expect(container).toMatchSnapshot();
  });
});