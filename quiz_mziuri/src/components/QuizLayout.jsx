import { useState } from "react";
import DifficultyButtons from "./DifficultyButtons";
import QuestionScreen from "./QuestionScreen";

function QuizLayout() {
  const [screen, setScreen] = useState("difficulty"); // "difficulty" | "question"

  function goToQuestion() {
    // all buttons go to the same question screen
    setScreen("question");
  }

  function goBack() {
    setScreen("difficulty");
  }

  return (
    <div className="quiz-container">
      <div className="quiz-header">
        <h1 className="quiz-title">Quiz</h1>
        <span style={{ fontWeight: 700 }}>
          {screen === "difficulty" ? "Choose level" : "Question"}
        </span>
      </div>

      {screen === "difficulty" ? (
        <>
          <p className="quiz-text">
            Small time to test your knowledge.
            <br />
            Please pick the difficulty.
          </p>
          <DifficultyButtons onPick={goToQuestion} />
        </>
      ) : (
        <QuestionScreen onBack={goBack} />
      )}
    </div>
  );
}

export default QuizLayout;

