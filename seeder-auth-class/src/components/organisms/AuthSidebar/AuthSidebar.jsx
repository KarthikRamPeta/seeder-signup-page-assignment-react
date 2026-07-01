import React, { Component } from "react";

import Logo from "../../atoms/Logo/Logo";

import "./AuthSidebar.css";

class AuthSidebar extends Component {
  render() {
    return (
      <aside className="auth-sidebar">
        <Logo />
      </aside>
    );
  }
}

export default AuthSidebar;