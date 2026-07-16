import AuthLayout from "../components/auth/AuthLayout";
import SignupForm from "../components/auth/SignupForm";

const Signup = () => {
  return (
    <AuthLayout
      title="Create Your Account 🚀"
      subtitle="Start reviewing resumes with AI in seconds."
    >
      <SignupForm />
    </AuthLayout>
  );
};

export default Signup;