import React from "react";

function StartScreen({ onStart }) {
  return (
    <div>
      <h1>Welcome to the Online Exam</h1>
      <button onClick={onStart}>Start Exam</button>
    </div>
  );
}

export default StartScreen;
