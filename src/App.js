import React, { useState } from "react";
import StartScreen from "./components/StartScreen";
import QuestionPage from "./components/QuestionPage";
import ResultPage from "./components/ResultPage";
import questions from "./data/questions.json";

function App() {
  const [step, setStep] = useState("start");
  const [score, setScore] = useState(0);
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleStart = () => setStep("exam");
  const handleFinish = (score) => {
    setScore(score);
    setStep("result");
  };

  return (
    <div>
      {step === "start" && <StartScreen onStart={handleStart} />}
      {step === "exam" && (
        <QuestionPage
          questions={questions}
          onFinish={handleFinish}
          currentIndex={currentIndex}
          setCurrentIndex={setCurrentIndex}
        />
      )}
      {step === "result" && <ResultPage score={score} total={questions.length} />}
    </div>
  );
}

export default App;
