import React from 'react';

export default function QuestionCard({ question, selectedIndex, onSelect }) {
  return (
    <div className="question-card">
      <h2>{question.text}</h2>
      <ul className="options">
        {question.options.map((opt, idx) => (
          <li
            key={idx}
            className={selectedIndex === idx ? 'selected' : ''}
            onClick={() => onSelect(idx)}
          >
            {opt}
          </li>
        ))}
      </ul>
    </div>
  );
}
