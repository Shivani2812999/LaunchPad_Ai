import { useRef } from "react";

const ResumeUpload = ({ file, setFile }) => {
  const fileInput = useRef();

  const handleFile = (e) => {
    setFile(e.target.files[0]);
  };

  return (
    <div className="bg-white rounded-2xl shadow p-6">

      <h2 className="text-xl font-semibold mb-5">
        Upload Resume
      </h2>

      <div
        className="border-2 border-dashed border-blue-300 rounded-xl p-10 text-center cursor-pointer hover:bg-blue-50"
        onClick={() => fileInput.current.click()}
      >

        <p className="text-5xl">📄</p>

        <p className="mt-3">
          Click to upload your Resume (PDF)
        </p>

        <input
          ref={fileInput}
          type="file"
          accept=".pdf"
          className="hidden"
          onChange={handleFile}
        />

      </div>

      {file && (
        <p className="mt-4 text-green-600">
          Selected: {file.name}
        </p>
      )}

    </div>
  );
};

export default ResumeUpload;