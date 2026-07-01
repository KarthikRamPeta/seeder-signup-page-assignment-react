import PasswordField from "./PasswordField";

export default {
  title: "Molecules/PasswordField",
  component: PasswordField,
};

export const Default = {
  render: () => (
    <div style={{ width: "450px" }}>
      <PasswordField />
    </div>
  ),
};

export const Error = {
  render: () => (
    <div style={{ width: "450px" }}>
      <PasswordField
        error="Password is required"
      />
    </div>
  ),
};