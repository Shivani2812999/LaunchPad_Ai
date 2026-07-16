const JobDescription = ({ jobDescription, setJobDescription }) => {
  return (
    <div className="bg-white rounded-2xl shadow p-6">

      <h2 className="text-xl font-semibold mb-4">
        Job Description
      </h2>

      <textarea
        rows="10"
        placeholder="Paste the Job Description here..."
        value={jobDescription}
        onChange={(e) => setJobDescription(e.target.value)}
        className="w-full border rounded-xl p-4 focus:ring-2 focus:ring-blue-500 outline-none"
      />

    </div>
  );
};

export default JobDescription;