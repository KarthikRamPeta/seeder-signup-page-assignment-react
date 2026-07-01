import React, { Component } from "react";
import "./Input.css";

class Input extends Component {
  render() {
    const {
      type = "text",
      placeholder,
      value,
      onChange,
      startIcon,
      endIcon,
      error,
    } = this.props;

    return (
      <div
        className={`input-wrapper ${
          error ? "error" : ""
        }`}
      >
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
}

export default Input;