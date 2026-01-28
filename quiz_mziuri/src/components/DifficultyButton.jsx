function DifficultyButton({ text, color, textColor = "white", onClick }) {
  return (
    <button
      className="difficulty-btn"
      style={{ backgroundColor: color, color: textColor }}
      onClick={onClick}
    >
      {text}
    </button>
  );
}

export default DifficultyButton;
