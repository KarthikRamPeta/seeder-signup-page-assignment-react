import AuthTemplate from "./AuthTemplate";

export default {
  title: "Templates/AuthTemplate",
  component: AuthTemplate,
  parameters: {
    layout: "fullscreen",
  },
};

export const Default = {
  render: () => (
    <div
      style={{
        width: "100vw",
        height: "100vh",
      }}
    >
      <AuthTemplate />
    </div>
  ),
};