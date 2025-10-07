import AuthForm from "../components/AuthForm";
import Header from "../components/Header";

const AuthPage = () => {
  return (
    <div className="relative h-screen flex items-center justify-center">
      <Header />
      <AuthForm />
    </div>
  );
};

export default AuthPage;
