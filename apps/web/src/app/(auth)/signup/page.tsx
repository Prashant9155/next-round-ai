import AuthLayout from "@/components/auth/auth-layout";
import SignupForm from "@/components/auth/signup-form";

const SignupPage = () => {
  return (
    <AuthLayout
      title="Create Account"
      subtitle="Start your AI-powered interview journey."
    >
      <SignupForm />
    </AuthLayout>
  );
};

export default SignupPage;