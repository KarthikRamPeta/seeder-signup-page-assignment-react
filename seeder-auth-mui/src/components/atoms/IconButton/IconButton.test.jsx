import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, test, expect, vi } from "vitest";

import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";

import IconButton from "./IconButton";

describe("IconButton Component", () => {
  test("should render successfully", () => {
    render(
      <IconButton
        ariaLabel="home"
        icon={<HomeOutlinedIcon data-testid="icon" />}
      />
    );

    expect(
      screen.getByRole("button")
    ).toBeInTheDocument();
  });

  test("should render the icon", () => {
    render(
      <IconButton
        ariaLabel="home"
        icon={<HomeOutlinedIcon data-testid="icon" />}
      />
    );

    expect(
      screen.getByTestId("icon")
    ).toBeInTheDocument();
  });

  test("should apply the aria-label correctly", () => {
    render(
      <IconButton
        ariaLabel="toggle password"
        icon={<HomeOutlinedIcon />}
      />
    );

    expect(
      screen.getByRole("button", {
        name: /toggle password/i,
      })
    ).toBeInTheDocument();
  });

  test("should call onClick when clicked", async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();

    render(
      <IconButton
        ariaLabel="home"
        icon={<HomeOutlinedIcon />}
        onClick={handleClick}
      />
    );

    await user.click(
      screen.getByRole("button")
    );

    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  test("should not call onClick when disabled", () => {
    const handleClick = vi.fn();

    render(
      <IconButton
        ariaLabel="home"
        icon={<HomeOutlinedIcon />}
        onClick={handleClick}
        disabled
      />
    );

    const button = screen.getByRole("button");

    expect(button).toBeDisabled();
    expect(handleClick).not.toHaveBeenCalled();
  });

  test("should render a disabled button", () => {
    render(
      <IconButton
        ariaLabel="home"
        icon={<HomeOutlinedIcon />}
        disabled
      />
    );

    expect(
      screen.getByRole("button")
    ).toBeDisabled();
  });

  test("should render an enabled button by default", () => {
    render(
      <IconButton
        ariaLabel="home"
        icon={<HomeOutlinedIcon />}
      />
    );

    expect(
      screen.getByRole("button")
    ).toBeEnabled();
  });

  test("should render with type='button'", () => {
    render(
      <IconButton
        ariaLabel="home"
        icon={<HomeOutlinedIcon />}
      />
    );

    expect(
      screen.getByRole("button")
    ).toHaveAttribute("type", "button");
  });

  test("should render only one button", () => {
    render(
      <IconButton
        ariaLabel="home"
        icon={<HomeOutlinedIcon />}
      />
    );

    expect(
      screen.getAllByRole("button")
    ).toHaveLength(1);
  });

  test("should match the snapshot", () => {
    const { container } = render(
      <IconButton
        ariaLabel="home"
        icon={<HomeOutlinedIcon />}
      />
    );

    expect(container).toMatchSnapshot();
  });
});