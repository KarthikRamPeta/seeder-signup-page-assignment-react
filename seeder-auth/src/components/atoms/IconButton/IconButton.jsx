import "./IconButton.css";

function IconButton({
  icon,
  onClick,
  type = "button",
  ariaLabel,
}) {
  return (
    <button
      type={type}
      className="icon-button"
      onClick={onClick}
      aria-label={ariaLabel}
    >
      {icon}
    </button>
  );
}

export default IconButton;