import React, { Component } from "react";

import Label from "../../atoms/Label/Label";
import Input from "../../atoms/Input/Input";

import "./FormField.css";

class FormField extends Component {
  render() {
    const {
      label,
      placeholder,
      value,
      onChange,
      type,
      startIcon,
      endIcon,
      error,
    } = this.props;

    return (
      <div className="form-field">
        {label && (
          <Label>
            {label}
          </Label>
        )}

        <Input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          startIcon={startIcon}
          endIcon={endIcon}
          error={error}
        />

        {error && (
          <span className="form-error">
            {error}
          </span>
        )}
      </div>
    );
  }
}

export default FormField;