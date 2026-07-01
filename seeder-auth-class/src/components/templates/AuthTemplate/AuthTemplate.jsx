import React, { Component } from "react";

import AuthSidebar from "../../organisms/AuthSidebar/AuthSidebar";
import SignupForm from "../../organisms/SignupForm/SignupForm";

import "./AuthTemplate.css";

class AuthTemplate extends Component {
  render() {
    return (
      <div className="auth-template">
        <div className="auth-template__sidebar">
          <AuthSidebar />
        </div>

        <div className="auth-template__content">
          <SignupForm />
        </div>
      </div>
    );
  }
}

export default AuthTemplate;