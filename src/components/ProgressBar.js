import React from 'react';

export default function ProgressBar({ current, total }) {
  return (
    <div className="progress-bar">
      Question {current + 1} of {total}
    </div>
  );
}
