import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, test, expect, vi } from "vitest";

import SocialButton from "./SocialButton";

describe("SocialButton Component", () => {
  const icon = "/google.svg";

  test("should render successfully", () => {
    render(
      <SocialButton
        icon={icon}
        label="Google"
      />
    );

    expect(
      screen.getByRole("button")
    ).toBeInTheDocument();
  });

  test("should render the label", () => {
    render(
      <SocialButton
        icon={icon}
        label="Google"
      />
    );

    expect(
      screen.getByText("Google")
    ).toBeInTheDocument();
  });

  test("should render the image", () => {
    render(
      <SocialButton
        icon={icon}
        label="Google"
      />
    );

    expect(
      screen.getByRole("img", {
        name: /google/i,
      })
    ).toBeInTheDocument();
  });

  test("should render the image with the correct src", () => {
    render(
      <SocialButton
        icon={icon}
        label="Google"
      />
    );

    expect(
      screen.getByRole("img", {
        name: /google/i,
      })
    ).toHaveAttribute("src", icon);
  });

  test("should render the image with the correct alt text", () => {
    render(
      <SocialButton
        icon={icon}
        label="Google"
      />
    );

    expect(
      screen.getByRole("img", {
        name: /google/i,
      })
    ).toHaveAttribute("alt", "Google");
  });

  test("should call onClick when clicked", async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();

    render(
      <SocialButton
        icon={icon}
        label="Google"
        onClick={handleClick}
      />
    );

    await user.click(
      screen.getByRole("button")
    );

    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  test("should render only one button", () => {
    render(
      <SocialButton
        icon={icon}
        label="Google"
      />
    );

    expect(
      screen.getAllByRole("button")
    ).toHaveLength(1);
  });

  test("should render only one image", () => {
    render(
      <SocialButton
        icon={icon}
        label="Google"
      />
    );

    expect(
      screen.getAllByRole("img")
    ).toHaveLength(1);
  });

  test("should render an enabled button", () => {
    render(
      <SocialButton
        icon={icon}
        label="Google"
      />
    );

    expect(
      screen.getByRole("button")
    ).toBeEnabled();
  });

  test("should match the snapshot", () => {
    const { container } = render(
      <SocialButton
        icon={icon}
        label="Google"
      />
    );

    expect(container).toMatchSnapshot();
  });
});