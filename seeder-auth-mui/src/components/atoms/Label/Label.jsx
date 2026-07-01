import InputLabel from "@mui/material/InputLabel";

import "./Label.css";

function Label({
  children,
  htmlFor,
}) {
  return (
    <InputLabel
      htmlFor={htmlFor}
      className="label"
    >
      {children}
    </InputLabel>
  );
}

export default Label;