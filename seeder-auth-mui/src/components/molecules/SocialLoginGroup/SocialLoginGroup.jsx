import GoogleIcon from "@mui/icons-material/Google";

import SocialButton from "../SocialButton/SocialButton";

import "./SocialLoginGroup.css";

function SocialLoginGroup() {
  return (
    <div className="social-login-group">
      <SocialButton
        label="Google"
        icon={
          <GoogleIcon className="google-icon" />
        }
      />

      <SocialButton
        label="Stripe"
        icon={
          <span className="stripe-icon">
            S
          </span>
        }
      />

      <SocialButton
        label="Xero"
        icon={
          <span className="xero-icon">
            X
          </span>
        }
      />
    </div>
  );
}

export default SocialLoginGroup;