import React, { Component } from "react";
import "./Logo.css";
import seederLogo from "../../../assets/images/seeder.svg";

class Logo extends Component {
  render() {
    return (
      <div className="logo">
        <img
          src={seederLogo}
          alt="Seeder"
          className="logo__image"
        />

        <span className="logo__text">
          Seeder
        </span>
      </div>
    );
  }
}

export default Logo;