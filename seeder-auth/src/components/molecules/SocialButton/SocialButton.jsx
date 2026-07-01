import "./SocialButton.css";

function SocialButton({
  icon,
  label,
}) {
  return (
    <button className="social-button">
      <img
        src={icon}
        alt={label}
      />

      <span>{label}</span>
    </button>
  );
}

export default SocialButton;