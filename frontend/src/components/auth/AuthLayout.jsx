const AuthLayout = ({ title, subtitle, children }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
        {/* Logo */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-blue-600">
            LaunchPad AI Pro
          </h1>

          <p className="text-gray-500 mt-2">
            AI Resume Reviewer Platform
          </p>
        </div>

        {/* Heading */}
        <div className="mb-6">
          <h2 className="text-2xl font-semibold text-gray-800">
            {title}
          </h2>

          <p className="text-gray-500 mt-1">
            {subtitle}
          </p>
        </div>

        {/* Form */}
        {children}
      </div>
    </div>
  );
};

export default AuthLayout;