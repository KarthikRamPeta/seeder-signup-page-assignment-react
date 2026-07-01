import "./Icon.css";

function Icon({
  children,
  size = 18,
}) {
  return (
    <span
      className="icon"
      style={{
        width: `${size}px`,
        height: `${size}px`,
      }}
    >
      {children}
    </span>
  );
}

export default Icon;