import { render, screen } from "@testing-library/react";
import { describe, test, expect } from "vitest";

import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";

import Icon from "./Icon";

describe("Icon Component", () => {
  test("should render successfully", () => {
    render(
      <Icon>
        <HomeOutlinedIcon data-testid="icon" />
      </Icon>
    );

    expect(
      screen.getByTestId("icon")
    ).toBeInTheDocument();
  });

  test("should render the child icon", () => {
    render(
      <Icon>
        <HomeOutlinedIcon data-testid="icon" />
      </Icon>
    );

    expect(
      screen.getByTestId("icon")
    ).toBeVisible();
  });

  test("should render only one icon", () => {
    render(
      <Icon>
        <HomeOutlinedIcon data-testid="icon" />
      </Icon>
    );

    expect(
      screen.getAllByTestId("icon")
    ).toHaveLength(1);
  });

  test("should render different child components", () => {
    render(
      <Icon>
        <span data-testid="custom-child">
          Test Icon
        </span>
      </Icon>
    );

    expect(
      screen.getByTestId("custom-child")
    ).toBeInTheDocument();
  });

  test("should accept a custom size prop", () => {
    const { container } = render(
      <Icon size={32}>
        <HomeOutlinedIcon />
      </Icon>
    );

    expect(container.firstChild).toBeInTheDocument();
  });

  test("should use the default size when no size prop is provided", () => {
    const { container } = render(
      <Icon>
        <HomeOutlinedIcon />
      </Icon>
    );

    expect(container.firstChild).toBeInTheDocument();
  });

  test("should match the snapshot", () => {
    const { container } = render(
      <Icon>
        <HomeOutlinedIcon />
      </Icon>
    );

    expect(container).toMatchSnapshot();
  });
});