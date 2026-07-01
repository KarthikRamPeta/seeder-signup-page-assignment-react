import Input from "./Input";
import { FiMail } from "react-icons/fi";

export default {
  title: "Atoms/Input",
  component: Input,
};

export const Default = {
  render: () => (
    <div style={{ width: "400px" }}>
      <Input
        placeholder="Email Address"
        startIcon={<FiMail />}
      />
    </div>
  ),
};

export const Error = {
  render: () => (
    <div style={{ width: "400px" }}>
      <Input
        placeholder="Email Address"
        startIcon={<FiMail />}
        error
      />
    </div>
  ),
};

export const Disabled = {
  render: () => (
    <div style={{ width: "400px" }}>
      <Input
        placeholder="Disabled"
        disabled
      />
    </div>
  ),
};