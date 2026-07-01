import React, { Component } from "react";
import "./IconButton.css";

class IconButton extends Component {
  render() {
    const {
      icon,
      onClick,
      type = "button",
      ariaLabel,
    } = this.props;

    return (
      <button
        type={type}
        className="icon-button"
        onClick={onClick}
        aria-label={ariaLabel}
      >
        {icon}
      </button>
    );
  }
}

export default IconButton;