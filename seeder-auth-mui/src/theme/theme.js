import { createTheme } from "@mui/material/styles";
import { COLORS } from "./palette";

const theme = createTheme({
  palette: {
    mode: "dark",

    primary: {
      main: COLORS.primary,
    },

    background: {
      default: COLORS.background,
      paper: COLORS.background,
    },

    text: {
      primary: COLORS.textPrimary,
      secondary: COLORS.textSecondary,
    },

    error: {
      main: COLORS.error,
    },
  },

  typography: {
    fontFamily: "Inter, sans-serif",
  },
});

export default theme;
