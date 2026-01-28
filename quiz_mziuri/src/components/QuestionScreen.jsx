import { useEffect, useState } from "react";

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function generateQuestion() {
  const a = randInt(2, 20);
  const b = randInt(2, 20);
  const ops = ["+", "-", "×"];
  const op = ops[randInt(0, ops.length - 1)];

  let correct;
  let text;

  if (op === "+") {
    correct = a + b;
    text = `What is ${a} + ${b}?`;
  } else if (op === "-") {
    correct = a - b;
    text = `What is ${a} - ${b}?`;
  } else {
    correct = a * b;
    text = `What is ${a} × ${b}?`;
  }

  const wrong1 = correct + randInt(1, 5);
  const wrong2 = correct - randInt(1, 5);
  const wrong3 = correct + randInt(6, 12);

  const options = shuffle([correct, wrong1, wrong2, wrong3]).map(String);

  return {
    text,
    options, 
    correctIndex: options.indexOf(String(correct)),
  };
}

function QuestionScreen({ onBack }) {
  const [q, setQ] = useState(() => generateQuestion());
  const [selectedIndex, setSelectedIndex] = useState(null);

  useEffect(() => {
    setQ(generateQuestion());
    setSelectedIndex(null);
  }, []);

  function pickOption(index) {
    setSelectedIndex(index);
  }

  function nextQuestion() {
    setQ(generateQuestion());
    setSelectedIndex(null);
  }

  const letters = ["A", "B", "C", "D"];

  return (
    <div>
      <p className="question-title">Answer the question:</p>

      <div className="question-box">
        <h2 className="question-text">{q.text}</h2>

        <div className="answers-grid">
          {q.options.map((opt, idx) => {
            const isSelected = selectedIndex === idx;

            return (
              <button
                key={idx}
                className={`answer-btn ${isSelected ? "selected" : ""}`}
                onClick={() => pickOption(idx)}
              >
                <span className="answer-letter">{letters[idx]}.</span>
                <span>{opt}</span>
              </button>
            );
          })}
        </div>

        <div className="question-actions">
          <button className="secondary-btn" onClick={onBack}>
            Back
          </button>

          <button className="primary-btn" onClick={nextQuestion}>
            Next Question
          </button>
        </div>
      </div>
    </div>
  );
}

export default QuestionScreen;
