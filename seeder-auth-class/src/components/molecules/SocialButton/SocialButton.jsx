import React, { Component } from "react";
import "./SocialButton.css";

class SocialButton extends Component {
  render() {
    const {
      icon,
      label,
    } = this.props;

    return (
      <button
        type="button"
        className="social-button"
      >
        <img
          src={icon}
          alt={label}
        />

        <span>{label}</span>
      </button>
    );
  }
}

export default SocialButton;