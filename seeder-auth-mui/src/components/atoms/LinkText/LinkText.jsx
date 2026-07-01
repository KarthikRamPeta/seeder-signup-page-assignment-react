import Link from "@mui/material/Link";

import "./LinkText.css";

function LinkText({
  children,
  href = "#",
}) {
  return (
    <Link
      href={href}
      underline="none"
      className="link-text"
    >
      {children}
    </Link>
  );
}

export default LinkText;