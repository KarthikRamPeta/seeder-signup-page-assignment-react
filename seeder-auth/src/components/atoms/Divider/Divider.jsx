import "./Divider.css";

function Divider({
  text = "Or",
}) {
  return (
    <div className="divider">
      <div className="divider-line" />

      <span className="divider-text">
        {text}
      </span>

      <div className="divider-line" />
    </div>
  );
}

export default Divider;