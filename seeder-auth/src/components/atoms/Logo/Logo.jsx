import "./Logo.css";
import seederLogo from "../../../assets/images/seeder.svg";

function Logo() {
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

export default Logo;