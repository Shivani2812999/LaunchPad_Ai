const AnalyzeButton = ({ loading, onClick }) => {
  return (
    <button
      onClick={onClick}
      disabled={loading}
      className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl font-semibold text-lg transition disabled:bg-gray-400"
    >
      {loading ? "Analyzing Resume..." : "Analyze Resume"}
    </button>
  );
};

export default AnalyzeButton;