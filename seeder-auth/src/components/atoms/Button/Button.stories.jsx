import Button from "./Button";

export default {
  title: "Atoms/Button",
  component: Button,
};

export const Primary = {
  render: () => (
    <div
      style={{
        width: "500px",
      }}
    >
      <Button>
        Sign Up
      </Button>
    </div>
  ),
};

export const Disabled = {
  render: () => (
    <div
      style={{
        width: "500px",
      }}
    >
      <Button disabled>
        Sign Up
      </Button>
    </div>
  ),
};

export const FullWidth = {
  render: () => (
    <div style={{ width: "500px" }}>
      <Button>
        Create Account
      </Button>
    </div>
  ),
};