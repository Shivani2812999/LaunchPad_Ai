import { useNavigate } from "react-router-dom";

const Cancel = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-red-50">
      <div className="bg-white shadow-xl rounded-2xl p-10 text-center max-w-md">
        <div className="text-6xl">❌</div>

        <h1 className="text-3xl font-bold mt-4">
          Payment Cancelled
        </h1>

        <p className="text-gray-500 mt-3">
          Your subscription has not been changed.
        </p>

        <button
          onClick={() => navigate("/pricing")}
          className="mt-8 bg-blue-600 text-white px-8 py-3 rounded-xl hover:bg-blue-700"
        >
          Back to Pricing
        </button>
      </div>
    </div>
  );
};

export default Cancel;