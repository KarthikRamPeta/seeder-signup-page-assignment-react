import { useState } from "react";

import {
  FiUser,
  FiMail
} from "react-icons/fi";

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
  const [formData, setFormData] =
    useState({
      name: "",
      email: "",
      password: "",
    });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  if (isSubmitted) {
    return (
      <div className="signup-success">
        <h2>🎉 Account Created</h2>

        <p>
          Your Seeder account has been created
          successfully.
        </p>

        <Button
          onClick={() =>
            setIsSubmitted(false)
          }
        >
          Create Another Account
        </Button>
      </div>
    );
  }
  
  const handleChange =
  field => event => {
    const value = event.target.value;

    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));

    setErrors(prev => {
      const updatedErrors = {
        ...prev,
      };

      switch (field) {
        case "name":
          if (value.trim()) {
            delete updatedErrors.name;
          }
          break;

        case "email":
          if (
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
              value
            )
          ) {
            delete updatedErrors.email;
          }
          break;

        case "password":
          if (
            value.length >= 8 &&
            /(?=.*[A-Z])(?=.*[0-9])/.test(
              value
            )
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

  const handleSubmit = e => {
  e.preventDefault();

  const validationErrors =
    validateSignup(formData);

  if (
    Object.keys(validationErrors).length > 0
  ) {
    setErrors(validationErrors);
    return;
  }

  setErrors({});
  setIsSubmitted(true);
};

  return (
    <form
      className="signup-form"
      onSubmit={handleSubmit}
    >
      <Typography variant="h2">
        Sign Up ✨
      </Typography>

      <div className="signup-form__fields">
        <FormField
        placeholder="Your Name"
        value={formData.name}
        onChange={handleChange("name")}
        startIcon={<FiUser size={16} />}
        error={errors.name}
        />

        <FormField
        placeholder="Email Address"
        value={formData.email}
        onChange={handleChange("email")}
        type="email"
        startIcon={<FiMail size={16} />}
        error={errors.email}
        />

        <PasswordField
          value={
            formData.password
          }
          onChange={handleChange(
            "password"
          )}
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
    </form>
  );
}

export default SignupForm;