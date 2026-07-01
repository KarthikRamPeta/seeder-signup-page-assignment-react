import Box from "@mui/material/Box";

import "./Icon.css";

function Icon({
  children,
  size = 18,
}) {
  return (
    <Box
      className="icon"
      style={{
        "--icon-size": `${size}px`,
      }}
    >
      {children}
    </Box>
  );
}

export default Icon;