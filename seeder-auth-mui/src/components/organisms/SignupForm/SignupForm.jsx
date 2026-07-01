import { useState } from "react";

import Paper from "@mui/material/Paper";

import PersonOutlineOutlinedIcon from "@mui/icons-material/PersonOutlineOutlined";
import MailOutlineOutlinedIcon from "@mui/icons-material/MailOutlineOutlined";
import CheckCircleOutlineOutlinedIcon from "@mui/icons-material/CheckCircleOutlineOutlined";

import Typography from "../../atoms/Typography/Typography";
import Button from "../../atoms/Button/Button";
import Divider from "../../atoms/Divider/Divider";
import LinkText from "../../atoms/LinkText/LinkText";

import FormField from "../../molecules/FormField/FormField";
import PasswordField from "../../molecules/PasswordField/PasswordField";
import SocialLoginGroup from "../../molecules/SocialLoginGroup/SocialLoginGroup";

import { validateSignup } from "../../../utils/validation";

import "./SignupForm.css";

function SignupForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = field => event => {
    const value = event.target.value;

    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));

    setErrors(prev => {
      const updatedErrors = { ...prev };

      switch (field) {
        case "name":
          if (value.trim()) delete updatedErrors.name;
          break;

        case "email":
          if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
            delete updatedErrors.email;
          }
          break;

        case "password":
          if (
            value.length >= 8 &&
            /(?=.*[A-Z])(?=.*[0-9])/.test(value)
          ) {
            delete updatedErrors.password;
          }
          break;

        default:
          break;
      }

      return updatedErrors;
    });
  };

  const handleSubmit = event => {
    event.preventDefault();

    const validationErrors = validateSignup(formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <Paper
        elevation={0}
        className="signup-success"
      >
        <div className="signup-success__content">
          <CheckCircleOutlineOutlinedIcon
            color="success"
            className="signup-success__icon"
          />

          <Typography variant="h1">
            Account Created
          </Typography>

          <Typography variant="body">
            Your Seeder account has been created successfully.
          </Typography>

          <Button
            onClick={() => setIsSubmitted(false)}
          >
            Create Another Account
          </Button>
        </div>
      </Paper>
    );
  }

  return (
    <form
      className="signup-form"
      onSubmit={handleSubmit}
    >
      <div className="signup-form__content">

        <Typography variant="h2">
          Sign Up ✨
        </Typography>

        <div className="signup-form__fields">
          <FormField
            id="name"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange("name")}
            startIcon={
              <PersonOutlineOutlinedIcon fontSize="small" />
            }
            error={errors.name}
          />

          <FormField
            id="email"
            name="email"
            type="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange("email")}
            startIcon={
              <MailOutlineOutlinedIcon fontSize="small" />
            }
            error={errors.email}
          />

          <PasswordField
            value={formData.password}
            onChange={handleChange("password")}
            error={errors.password}
          />
        </div>

        <Button type="submit">
          Sign Up
        </Button>

        <Divider text="Or" />

        <SocialLoginGroup />

        <div className="signup-form__footer">
          <Typography variant="caption">
            Already have an account?
          </Typography>

          <LinkText href="#">
            Login
          </LinkText>
        </div>

      </div>
    </form>
  );
}

export default SignupForm;