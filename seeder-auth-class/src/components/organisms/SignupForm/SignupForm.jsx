import React, { Component } from "react";

import {
  FiUser,
  FiMail,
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

class SignupForm extends Component {
  constructor(props) {
    super(props);

    this.state = {
      formData: {
        name: "",
        email: "",
        password: "",
      },

      errors: {},

      isSubmitted: false,
    };
  }

  handleChange = field => event => {
    const value = event.target.value;

    this.setState(prevState => {
      const updatedErrors = {
        ...prevState.errors,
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

      return {
        formData: {
          ...prevState.formData,
          [field]: value,
        },

        errors: updatedErrors,
      };
    });
  };

  handleSubmit = event => {
    event.preventDefault();

    const validationErrors =
      validateSignup(
        this.state.formData
      );

    if (
      Object.keys(validationErrors)
        .length > 0
    ) {
      this.setState({
        errors: validationErrors,
      });

      return;
    }

    this.setState({
      errors: {},
      isSubmitted: true,
    });
  };

  handleReset = () => {
    this.setState({
      formData: {
        name: "",
        email: "",
        password: "",
      },

      errors: {},

      isSubmitted: false,
    });
  };

  render() {
    const {
      formData,
      errors,
      isSubmitted,
    } = this.state;

    if (isSubmitted) {
      return (
        <div className="signup-success">
          <h2>
            🎉 Account Created
          </h2>

          <p>
            Your Seeder account has
            been created successfully.
          </p>

          <Button
            onClick={
              this.handleReset
            }
          >
            Create Another Account
          </Button>
        </div>
      );
    }

    return (
      <form
        className="signup-form"
        onSubmit={
          this.handleSubmit
        }
      >
        <Typography variant="h2">
          Sign Up ✨
        </Typography>

        <div className="signup-form__fields">
          <FormField
            placeholder="Your Name"
            value={formData.name}
            onChange={this.handleChange(
              "name"
            )}
            startIcon={
              <FiUser size={16} />
            }
            error={errors.name}
          />

          <FormField
            placeholder="Email Address"
            type="email"
            value={formData.email}
            onChange={this.handleChange(
              "email"
            )}
            startIcon={
              <FiMail size={16} />
            }
            error={errors.email}
          />

          <PasswordField
            value={
              formData.password
            }
            onChange={this.handleChange(
              "password"
            )}
            error={
              errors.password
            }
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
}

export default SignupForm;