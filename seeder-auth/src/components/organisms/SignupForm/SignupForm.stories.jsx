import SignupForm from "./SignupForm";

export default {
  title: "Organisms/SignupForm",
  component: SignupForm,
};

export const Default = {
  render: () => (
    <div
      style={{
        padding: "40px",
        width: "650px",
      }}
    >
      <SignupForm />
    </div>
  ),
};