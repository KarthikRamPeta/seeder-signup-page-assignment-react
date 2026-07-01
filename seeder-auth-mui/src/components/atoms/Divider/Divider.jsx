import MuiDivider from "@mui/material/Divider";

import "./Divider.css";

function Divider({
  text = "Or",
}) {
  return (
    <MuiDivider className="divider">
      {text}
    </MuiDivider>
  );
}

export default Divider;