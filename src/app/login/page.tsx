// src/app/login/page.tsx
import { LoginForm } from "./login-form";

const LoginPage = () => {
  return (
    <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-sm">
        <LoginForm />
      </div>
    </div>
  );
};

export default LoginPage;

const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault();

  // pseudo login
  localStorage.setItem(
    "user",
    JSON.stringify({
      isAuthenticated: true,
      role: "organizer",
      email: "organizer@test.com",
    })
  );

  window.location.href = "/organizer/dashboard";
};