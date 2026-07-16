import { useNavigate } from "react-router-dom";

const Success = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-green-50">
      <div className="bg-white shadow-xl rounded-2xl p-10 text-center max-w-md">
        <div className="text-6xl">🎉</div>

        <h1 className="text-3xl font-bold mt-4">
          Payment Successful!
        </h1>

        <p className="text-gray-500 mt-3">
          Thank you for upgrading to LaunchPad AI Pro.
        </p>

        <button
          onClick={() => navigate("/Dashboard")}
          className="mt-8 bg-blue-600 text-white px-8 py-3 rounded-xl hover:bg-blue-700"
        >
          Go to Dashboard
        </button>
      </div>
    </div>
  );
};

export default Success;