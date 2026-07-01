import Label from "../../atoms/Label/Label";
import Input from "../../atoms/Input/Input";

import "./FormField.css";

function FormField({
  id,
  name,
  label,
  type,
  placeholder,
  value,
  onChange,
  startIcon,
  endIcon,
  error,
  disabled = false,
}) {
  return (
    <div className="form-field">
      {label && (
        <Label htmlFor={id}>
          {label}
        </Label>
      )}

      <Input
        id={id}
        name={name}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        startIcon={startIcon}
        endIcon={endIcon}
        error={error}
        helperText={error}
        disabled={disabled}
      />
    </div>
  );
}

export default FormField;