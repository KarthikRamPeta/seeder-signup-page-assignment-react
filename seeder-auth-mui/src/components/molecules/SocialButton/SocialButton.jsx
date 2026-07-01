import ButtonBase from "@mui/material/ButtonBase";
import Typography from "@mui/material/Typography";

import "./SocialButton.css";

function SocialButton({
  icon,
  label,
  onClick,
}) {
  return (
    <ButtonBase
      onClick={onClick}
      className="social-button"
    >
      <img
        src={icon}
        alt={label}
        className="social-button__icon"
      />

      <Typography
        variant="body2"
        className="social-button__label"
      >
        {label}
      </Typography>
    </ButtonBase>
  );
}

export default SocialButton;