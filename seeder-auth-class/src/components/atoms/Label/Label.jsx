import React, { Component } from "react";
import "./Label.css";

class Label extends Component {
  render() {
    const {
      children,
      htmlFor,
    } = this.props;

    return (
      <label
        className="label"
        htmlFor={htmlFor}
      >
        {children}
      </label>
    );
  }
}

export default Label;