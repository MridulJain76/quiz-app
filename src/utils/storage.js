export const loadAnswers = () => {
  const saved = localStorage.getItem('answers');
  return saved ? JSON.parse(saved) : {};
};

export const saveAnswers = (answers) => {
  localStorage.setItem('answers', JSON.stringify(answers));
};

export const clearAnswers = () => {
  localStorage.removeItem('answers');
};
