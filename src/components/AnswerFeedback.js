const AnswerFeedback = () => {
  return (
    <div className="flex gap-3 mt-3">
      <button className="px-3 py-1 bg-green-200 dark:bg-green-700 rounded">👍</button>
      <button className="px-3 py-1 bg-red-200 dark:bg-red-700 rounded">👎</button>
    </div>
  );
};

export default AnswerFeedback;
