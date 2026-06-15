import AuthLayout from "@/components/auth/auth-layout";
import LoginForm from "@/components/auth/login-form";

const LoginPage = () => {
  return (
    <AuthLayout
      title="Welcome Back"
      subtitle="Login to continue your interview preparation."
    >
      <LoginForm />
    </AuthLayout>
  );
};

export default LoginPage;