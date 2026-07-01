import React, { Component } from "react";
import "./LinkText.css";

class LinkText extends Component {
  render() {
    const {
      children,
      href = "#",
    } = this.props;

    return (
      <a
        href={href}
        className="link-text"
      >
        {children}
      </a>
    );
  }
}

export default LinkText;