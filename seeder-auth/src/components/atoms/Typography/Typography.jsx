import "./Typography.css";

function Typography({
  children,
  variant = "body",
}) {
  return (
    <p className={`typography typography--${variant}`}>
      {children}
    </p>
  );
}

export default Typography;