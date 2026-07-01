import { render, screen } from "@testing-library/react";
import { describe, test, expect } from "vitest";

import Typography from "./Typography";

describe("Typography Component", () => {
  test("should render successfully", () => {
    render(
      <Typography>
        Hello World
      </Typography>
    );

    expect(
      screen.getByText("Hello World")
    ).toBeInTheDocument();
  });

  test("should render body text by default", () => {
    render(
      <Typography>
        Default Body
      </Typography>
    );

    expect(
      screen.getByText("Default Body")
    ).toBeVisible();
  });

  test("should render the h1 variant", () => {
    render(
      <Typography variant="h1">
        Main Heading
      </Typography>
    );

    expect(
      screen.getByRole("heading", {
        name: /main heading/i,
      })
    ).toBeInTheDocument();
  });

  test("should render the h2 variant", () => {
    render(
      <Typography variant="h2">
        Section Heading
      </Typography>
    );

    expect(
      screen.getByRole("heading", {
        name: /section heading/i,
      })
    ).toBeInTheDocument();
  });

  test("should render the body variant", () => {
    render(
      <Typography variant="body">
        Body Text
      </Typography>
    );

    expect(
      screen.getByText("Body Text")
    ).toBeInTheDocument();
  });

  test("should render the caption variant", () => {
    render(
      <Typography variant="caption">
        Caption Text
      </Typography>
    );

    expect(
      screen.getByText("Caption Text")
    ).toBeInTheDocument();
  });

  test("should render different text correctly", () => {
    render(
      <Typography variant="body">
        Welcome to Seeder
      </Typography>
    );

    expect(
      screen.getByText("Welcome to Seeder")
    ).toBeVisible();
  });

  test("should render only one typography element", () => {
    render(
      <Typography>
        Single Text
      </Typography>
    );

    expect(
      screen.getAllByText("Single Text")
    ).toHaveLength(1);
  });

  test("should match the snapshot", () => {
    const { container } = render(
      <Typography variant="h2">
        Snapshot Test
      </Typography>
    );

    expect(container).toMatchSnapshot();
  });
});