import FormField from "./FormField";
import { FiMail } from "react-icons/fi";

export default {
  title: "Molecules/FormField",
  component: FormField,
};

export const Default = {
  render: () => (
    <div style={{ width: "450px" }}>
      <FormField
        placeholder="Email Address"
        startIcon={<FiMail />}
      />
    </div>
  ),
};

export const Error = {
  render: () => (
    <div style={{ width: "450px" }}>
      <FormField
        placeholder="Email Address"
        startIcon={<FiMail />}
        error="Email is required"
      />
    </div>
  ),
};