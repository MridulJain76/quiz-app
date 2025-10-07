import React, { useState, useEffect } from 'react';
import questionsData from './data/questions.json';
import QuestionCard from './components/QuestionCard';
import ProgressBar from './components/ProgressBar';
import Summary from './components/Summary';
import { loadAnswers, saveAnswers, clearAnswers } from './utils/storage';

export default function App() {
  const questions = questionsData;
  const total = questions.length;

  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState(loadAnswers());
  const [showSummary, setShowSummary] = useState(false);

  useEffect(() => {
    saveAnswers(answers);
  }, [answers]);

  const handleSelect = (index) => {
    const qid = questions[current].id;
    setAnswers({ ...answers, [qid]: index });
  };

  const goPrev = () => {
    if (current > 0) setCurrent(current - 1);
  };

  const goNext = () => {
    if (current < total - 1) setCurrent(current + 1);
  };

  const handleFinish = () => setShowSummary(true);
  const handleRestart = () => {
    clearAnswers();
    setAnswers({});
    setCurrent(0);
    setShowSummary(false);
  };

  if (showSummary) {
    return <Summary questions={questions} answers={answers} onRestart={handleRestart} />;
  }

  const q = questions[current];
  const selectedForCurrent = answers[q.id];

  return (
    <div className="app-container">
      <ProgressBar current={current} total={total} />
      <QuestionCard question={q} selectedIndex={selectedForCurrent} onSelect={handleSelect} />
      <div className="controls">
        <button onClick={goPrev} disabled={current === 0}>Previous</button>
        {current < total - 1 ? (
          <button onClick={goNext} disabled={selectedForCurrent === undefined}>Next</button>
        ) : (
          <button onClick={handleFinish} disabled={selectedForCurrent === undefined}>Finish</button>
        )}
      </div>
    </div>
  );
}
