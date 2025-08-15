import React, { useState } from "react";

function QuestionPage({ questions, onFinish, currentIndex, setCurrentIndex }) {
  const [score, setScore] = useState(0);

  const handleOptionClick = (option) => {
    if (option === questions[currentIndex].answer) {
      setScore(score + 1);
    }

    if (currentIndex + 1 < questions.length) {
      setCurrentIndex(currentIndex + 1);
    } else {
      onFinish(score + (option === questions[currentIndex].answer ? 1 : 0));
    }
  };

  return (
    <div>
      <h2>Question {currentIndex + 1}</h2>
      <p>{questions[currentIndex].question}</p>
      {questions[currentIndex].options.map((option, index) => (
        <button key={index} onClick={() => handleOptionClick(option)}>
          {option}
        </button>
      ))}
    </div>
  );
}

export default QuestionPage;
