import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

import seederLogo from "../../../assets/images/seeder.svg";

import "./Logo.css";

function Logo() {
  return (
    <Box className="logo">
      <Box
        component="img"
        src={seederLogo}
        alt="Seeder"
        className="logo__image"
      />

      <Typography
        variant="h4"
        className="logo__text"
      >
        Seeder
      </Typography>
    </Box>
  );
}

export default Logo;