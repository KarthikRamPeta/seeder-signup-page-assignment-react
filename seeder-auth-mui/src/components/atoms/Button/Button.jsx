import MuiButton from "@mui/material/Button";

import "./Button.css";

function Button({
  children,
  onClick,
  type = "button",
  disabled = false,
}) {
  return (
    <MuiButton
      fullWidth
      variant="contained"
      type={type}
      disabled={disabled}
      onClick={onClick}
      className="button"
    >
      {children}
    </MuiButton>
  );
}

export default Button;