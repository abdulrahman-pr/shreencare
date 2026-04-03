import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function LoginPage({ lang, theme }) {
  const { signIn, signInWithGoogle } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const t =
    lang === "ar"
      ? {
          title: "تسجيل الدخول",
          email: "البريد الإلكتروني",
          password: "كلمة المرور",
          login: "دخول",
          google: "دخول باستخدام Gmail",
          noAccount: "معندكش حساب؟",
          signup: "إنشاء حساب",
          adminHint: "بيانات الأدمن",
        }
      : {
          title: "Login",
          email: "Email",
          password: "Password",
          login: "Login",
          google: "Continue with Gmail",
          noAccount: "No account?",
          signup: "Sign up",
          adminHint: "Admin credentials",
        };

  function onSubmit(e) {
    e.preventDefault();
    const result = signIn({ email, password });
    if (!result.ok) {
      setError(result.message);
      return;
    }
    navigate("/");
  }

  function onGoogle() {
    const gmail = window.prompt("Enter your Gmail:");
    if (!gmail) return;
    const name = window.prompt("Enter your name:");
    const result = signInWithGoogle({ email: gmail, name });
    if (!result.ok) {
      setError(result.message);
      return;
    }
    navigate("/");
  }

  return (
    <main className="pt-28 px-4 sm:px-6 lg:px-8">
      <div className={`max-w-md mx-auto rounded-2xl border p-6 ${
        theme === "dark" ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"
      }`}>
        <h1 className={`text-2xl font-semibold ${theme === "dark" ? "text-white" : "text-slate-900"}`}>{t.title}</h1>
        <form onSubmit={onSubmit} className="mt-5 space-y-4">
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={t.email}
            className={`w-full rounded-xl border px-4 py-3 ${
              theme === "dark" ? "border-slate-700 bg-slate-950 text-white" : "border-slate-200"
            }`}
          />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder={t.password}
            className={`w-full rounded-xl border px-4 py-3 ${
              theme === "dark" ? "border-slate-700 bg-slate-950 text-white" : "border-slate-200"
            }`}
          />
          {error ? <p className="text-sm text-rose-600">{error}</p> : null}
          <button className="w-full rounded-xl px-4 py-3 bg-slate-900 text-white font-semibold">
            {t.login}
          </button>
        </form>

        <button
          type="button"
          onClick={onGoogle}
          className={`mt-3 w-full rounded-xl px-4 py-3 border font-semibold ${
            theme === "dark" ? "border-slate-700 text-white" : "border-slate-200"
          }`}
        >
          {t.google}
        </button>

        <p className={`mt-4 text-sm ${theme === "dark" ? "text-slate-300" : "text-slate-600"}`}>
          {t.noAccount}{" "}
          <Link to="/signup" className="text-pink-600 font-semibold">
            {t.signup}
          </Link>
        </p>

      </div>
    </main>
  );
}

