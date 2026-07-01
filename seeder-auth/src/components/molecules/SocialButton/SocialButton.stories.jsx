import { FcGoogle } from "react-icons/fc";
import { FaStripe } from "react-icons/fa";

import SocialButton from "./SocialButton";

export default {
  title: "Molecules/SocialButton",
  component: SocialButton,
};

export const Showcase = {
  render: () => (
    <div
      style={{
        display: "flex",
        gap: "16px",
      }}
    >
      <SocialButton
        icon={<FcGoogle size={30} />}
        label="Google"
      />

      <SocialButton
        icon={<FaStripe size={30} />}
        label="Stripe"
      />

      <SocialButton
        icon={
          <div
            style={{
              width: 30,
              height: 30,
              borderRadius: "50%",
              background: "#13B5EA",
              color: "white",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              fontWeight: 700,
            }}
          >
            X
          </div>
        }
        label="Xero"
      />
    </div>
  ),
};