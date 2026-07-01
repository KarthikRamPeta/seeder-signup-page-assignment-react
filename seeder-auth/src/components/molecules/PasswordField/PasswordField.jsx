import { useState } from "react";
import { FiEye, FiEyeOff, FiLock } from "react-icons/fi";

import FormField from "../FormField/FormField";
import IconButton from "../../atoms/IconButton/IconButton";

function PasswordField({
  value,
  onChange,
  error,
}) {
  const [showPassword, setShowPassword] =
    useState(false);

  return (
    <FormField
      placeholder="Password"
      value={value}
      onChange={onChange}
      type={showPassword ? "text" : "password"}
      startIcon={<FiLock size={16} />}
      error={error}
      endIcon={
        <IconButton
          ariaLabel="toggle password"
          icon={
            showPassword
              ? <FiEyeOff size={16} />
              : <FiEye size={16} />
          }
          onClick={() =>
            setShowPassword(!showPassword)
          }
        />
      }
    />
  );
}

export default PasswordField;