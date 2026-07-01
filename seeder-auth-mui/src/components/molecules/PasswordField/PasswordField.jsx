import { useState } from "react";

import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import VisibilityOffOutlinedIcon from "@mui/icons-material/VisibilityOffOutlined";

import FormField from "../FormField/FormField";
import IconButton from "../../atoms/IconButton/IconButton";

function PasswordField({
  value,
  onChange,
  error,
}) {
  const [showPassword, setShowPassword] = useState(false);

  const handleTogglePassword = () => {
    setShowPassword((prev) => !prev);
  };

  return (
    <FormField
      id="password"
      name="password"
      placeholder="Password"
      type={showPassword ? "text" : "password"}
      value={value}
      onChange={onChange}
      startIcon={
        <LockOutlinedIcon fontSize="small" />
      }
      endIcon={
        <IconButton
          ariaLabel="Toggle Password"
          onClick={handleTogglePassword}
          icon={
            showPassword
              ? <VisibilityOffOutlinedIcon fontSize="small" />
              : <VisibilityOutlinedIcon fontSize="small" />
          }
        />
      }
      error={error}
    />
  );
}

export default PasswordField;