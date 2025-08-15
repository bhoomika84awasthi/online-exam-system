import React from "react";

function ResultPage({ score, total }) {
  return (
    <div>
      <h1>Exam Finished</h1>
      <p>Your Score: {score} / {total}</p>
    </div>
  );
}

export default ResultPage;
