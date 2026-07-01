import MuiTypography from "@mui/material/Typography";

import "./Typography.css";

function Typography({
  children,
  variant = "body",
}) {
  const variants = {
    h1: "h4",
    h2: "h2",
    body: "body2",
    caption: "caption",
  };

  return (
    <MuiTypography
      variant={variants[variant]}
      className={`typography typography--${variant}`}
    >
      {children}
    </MuiTypography>
  );
}

export default Typography;