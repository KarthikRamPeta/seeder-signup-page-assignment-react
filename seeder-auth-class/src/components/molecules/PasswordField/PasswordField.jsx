import React, { Component } from "react";
import {
  FiEye,
  FiEyeOff,
  FiLock,
} from "react-icons/fi";

import FormField from "../FormField/FormField";
import IconButton from "../../atoms/IconButton/IconButton";

class PasswordField extends Component {
  constructor(props) {
    super(props);

    this.state = {
      showPassword: false,
    };
  }

  handleTogglePassword = () => {
    this.setState(prevState => ({
      showPassword:
        !prevState.showPassword,
    }));
  };

  render() {
    const {
      value,
      onChange,
      error,
    } = this.props;

    const {
      showPassword,
    } = this.state;

    return (
      <FormField
        placeholder="Password"
        value={value}
        onChange={onChange}
        type={
          showPassword
            ? "text"
            : "password"
        }
        startIcon={
          <FiLock size={16} />
        }
        error={error}
        endIcon={
          <IconButton
            ariaLabel="toggle password"
            icon={
              showPassword ? (
                <FiEyeOff size={16} />
              ) : (
                <FiEye size={16} />
              )
            }
            onClick={
              this.handleTogglePassword
            }
          />
        }
      />
    );
  }
}

export default PasswordField;