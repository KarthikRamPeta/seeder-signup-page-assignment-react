import "./Input.css";

function Input({
  type = "text",
  placeholder,
  value,
  onChange,
  startIcon,
  endIcon,
  error,
}) {
  return (
    <div className={`input-wrapper ${error ? "error" : ""}`}>
      {startIcon && (
        <span className="input-icon">
          {startIcon}
        </span>
      )}

      <input
        className="input"
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
      />

      {endIcon && (
        <span className="input-icon">
          {endIcon}
        </span>
      )}
    </div>
  );
}

export default Input;