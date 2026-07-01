import React, { Component } from "react";
import "./Typography.css";

class Typography extends Component {
  render() {
    const {
      children,
      variant = "body",
    } = this.props;

    return (
      <p
        className={`typography typography--${variant}`}
      >
        {children}
      </p>
    );
  }
}

export default Typography;