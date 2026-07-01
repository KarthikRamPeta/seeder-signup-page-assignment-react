import React, { Component } from "react";
import "./Button.css";

class Button extends Component {
  render() {
    const {
      children,
      onClick,
      type = "button",
      disabled,
    } = this.props;

    return (
      <button
        type={type}
        className="button"
        onClick={onClick}
        disabled={disabled}
      >
        {children}
      </button>
    );
  }
}

export default Button;