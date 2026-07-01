import MuiIconButton from "@mui/material/IconButton";

import "./IconButton.css";

function IconButton({
  icon,
  onClick,
  ariaLabel,
  disabled = false,
}) {
  return (
    <MuiIconButton
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      disabled={disabled}
      size="small"
      className="icon-button"
    >
      {icon}
    </MuiIconButton>
  );
}

export default IconButton;