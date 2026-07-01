import React, { Component } from "react";
import "./Divider.css";

class Divider extends Component {
  render() {
    const {
      text = "Or",
    } = this.props;

    return (
      <div className="divider">
        <div className="divider-line" />

        <span className="divider-text">
          {text}
        </span>

        <div className="divider-line" />
      </div>
    );
  }
}

export default Divider;