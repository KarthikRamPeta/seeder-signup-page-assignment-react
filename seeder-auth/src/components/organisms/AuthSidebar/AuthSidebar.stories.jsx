import AuthSidebar from "./AuthSidebar";

export default {
  title: "Organisms/AuthSidebar",
  component: AuthSidebar,
};

export const Default = {
  render: () => (
    <div
      style={{
        width: "500px",
        height: "700px",
      }}
    >
      <AuthSidebar />
    </div>
  ),
};