import SocialButton from "../SocialButton/SocialButton";

import google from "../../../assets/images/google.svg";
import stripe from "../../../assets/images/stripe.svg"
import xero from "../../../assets/images/xero.svg";

import "./SocialLoginGroup.css";

function SocialLoginGroup() {
  return (
    <div className="social-group">
      <SocialButton
        icon={google}
        label="Google"
      />

      <SocialButton
        icon={stripe}
        label="Stripe"
      />

      <SocialButton
        icon={xero}
        label="Xero"
      />
    </div>
  );
}

export default SocialLoginGroup;