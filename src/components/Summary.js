import React from 'react';

export default function Summary({ questions, answers, onRestart }) {
  const correctCount = questions.reduce(
    (acc, q) => acc + (answers[q.id] === q.correctAnswerIndex ? 1 : 0),
    0
  );

  return (
    <div className="summary-container">
      <h2>Quiz Summary</h2>
      <p className="score">
        You scored {correctCount} / {questions.length}
      </p>

      <div className="summary-list">
        {questions.map((q, idx) => {
          const selected = answers[q.id];
          const correct = q.correctAnswerIndex;
          const isCorrect = selected === correct;

          return (
            <div key={q.id} className={`summary-item ${isCorrect ? 'correct' : 'incorrect'}`}>
              <p className="question">{idx + 1}. {q.text}</p>
              <p>
                <strong>Your answer:</strong> {selected !== undefined ? q.options[selected] : 'Not answered'}
              </p>
              <p>
                <strong>Correct answer:</strong> {q.options[correct]}
              </p>
              <p className="result">{isCorrect ? 'Correct ✅' : 'Incorrect ❌'}</p>
            </div>
          );
        })}
      </div>

      <button className="btn primary restart-btn" onClick={onRestart}>
        Restart Quiz
      </button>
    </div>
  );
}
