import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";

import "./Input.css";

function Input({
  type = "text",
  id,
  name,
  placeholder,
  value,
  onChange,
  startIcon,
  endIcon,
  error,
  helperText,
  disabled = false,
}) {
  return (
    <TextField
      className="input"
      fullWidth
      id={id}
      name={name}
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      error={Boolean(error)}
      helperText={helperText}
      disabled={disabled}
      variant="outlined"
      InputProps={{
        startAdornment: startIcon && (
          <InputAdornment position="start">
            {startIcon}
          </InputAdornment>
        ),

        endAdornment: endIcon && (
          <InputAdornment position="end">
            {endIcon}
          </InputAdornment>
        ),
      }}
    />
  );
}

export default Input;