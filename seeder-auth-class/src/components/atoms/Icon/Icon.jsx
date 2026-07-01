import React, { Component } from "react";
import "./Icon.css";

class Icon extends Component {
  render() {
    const {
      children,
      size = 18,
    } = this.props;

    return (
      <span
        className="icon"
        style={{
          width: `${size}px`,
          height: `${size}px`,
        }}
      >
        {children}
      </span>
    );
  }
}

export default Icon;