import DifficultyButton from "./DifficultyButton";

function DifficultyButtons({ onPick }) {
  return (
    <div className="difficulty-row">
      <DifficultyButton text="Easy" color="#22c55e" onClick={onPick} />
      <DifficultyButton text="Medium" color="#facc15" textColor="#111" onClick={onPick} />
      <DifficultyButton text="Hard" color="#ef4444" onClick={onPick} />
    </div>
  );
}

export default DifficultyButtons;
