import "./Button.css";

function Button({
  children,
  onClick,
  type = "button",
  disabled,
}) {
  return (
    <button
      type={type}
      className="button"
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}

export default Button;