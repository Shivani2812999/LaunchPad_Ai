const ReviewResult = ({ result }) => {
  if (!result) return null;

  return (
    <div className="bg-white rounded-xl shadow p-6 mt-8">

      <h2 className="text-2xl font-bold mb-5">
        AI Review Result
      </h2>

      <div className="mb-5">
        <p className="text-lg">
          ATS Score
        </p>

        <h1 className="text-5xl font-bold text-green-600">
          {result.score}%
        </h1>
      </div>

      <div className="mt-6">

        <h3 className="font-semibold mb-3">
          Suggestions
        </h3>

        <ul className="list-disc pl-5 space-y-2">
          {result.suggestions.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>

      </div>

    </div>
  );
};

export default ReviewResult;