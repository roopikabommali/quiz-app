import { useState } from "react";
import questions from "./data/questions";
import "./App.css";

function App() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const handleAnswer = (selectedOption) => {
    if (selectedOption === questions[currentQuestion].answer) {
      setScore(score + 1);
    }

    const nextQuestion = currentQuestion + 1;

    if (nextQuestion < questions.length) {
      setCurrentQuestion(nextQuestion);
    } else {
      setShowResult(true);
    }
  };

  const getResultMessage = () => {
    if (score === 4)
      return "🎉 Gadget Master! Doraemon would trust you with the Anywhere Door!";
    if (score === 3)
      return "😄 Great job! You're almost as smart as Doraemon!";
    if (score === 2)
      return "😊 Not bad! Nobita would be proud of you.";
    return "😂 Looks like Gian stole your answers! Try again!";
  };

  return (
    <div className="container">
      <h1>🤖 Doraemon Fun Quiz 🚪</h1>

      {showResult ? (
        <div>
          <h2>Quiz Finished!</h2>
          <h3>
            Score: {score}/{questions.length}
          </h3>
          <p>{getResultMessage()}</p>
        </div>
      ) : (
        <>
          <h2>{questions[currentQuestion].question}</h2>

          {questions[currentQuestion].options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleAnswer(option)}
            >
              {option}
            </button>
          ))}
        </>
      )}
    </div>
  );
}

export default App;