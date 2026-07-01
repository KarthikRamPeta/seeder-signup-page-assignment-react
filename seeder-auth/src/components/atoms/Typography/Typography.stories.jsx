import Typography from "./Typography";

export default {
  title: "Atoms/Typography",
  component: Typography,
};

export const AllVariants = {
  render: () => (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "20px",
        width: "500px",
      }}
    >
      <Typography variant="h1">
        Sign Up
      </Typography>

      <Typography variant="h2">
        Welcome Back
      </Typography>

      <Typography variant="body">
        This is body text
      </Typography>

      <Typography variant="caption">
        This is caption text
      </Typography>
    </div>
  ),
};