import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function SignupPage({ lang, theme }) {
  const { signUp } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const t =
    lang === "ar"
      ? {
          title: "إنشاء حساب",
          name: "الاسم",
          email: "البريد الإلكتروني",
          password: "كلمة المرور",
          signup: "تسجيل",
          haveAccount: "عندك حساب؟",
          login: "دخول",
          invalidName: "الاسم لازم يكون حرفين على الأقل.",
          invalidEmail: "اكتب بريد إلكتروني صحيح.",
          weakPassword:
            "كلمة المرور لازم تكون 8 أحرف على الأقل وتحتوي على حرف كبير وصغير ورقم ورمز.",
        }
      : {
          title: "Sign up",
          name: "Name",
          email: "Email",
          password: "Password",
          signup: "Create account",
          haveAccount: "Have an account?",
          login: "Login",
          invalidName: "Please enter at least 2 characters for name.",
          invalidEmail: "Please enter a valid email.",
          weakPassword:
            "Password must be at least 8 chars and include uppercase, lowercase, number, and special character.",
        };

  function onSubmit(e) {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError(t.invalidName);
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setError(t.invalidEmail);
      return;
    }
    const strongPassword =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d]).{8,}$/;
    if (!strongPassword.test(password)) {
      setError(t.weakPassword);
      return;
    }
    const result = signUp({ name, email, password });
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
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t.name}
            className={`w-full rounded-xl border px-4 py-3 ${
              theme === "dark" ? "border-slate-700 bg-slate-950 text-white" : "border-slate-200"
            }`}
          />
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
            {t.signup}
          </button>
        </form>
        <p className={`mt-4 text-sm ${theme === "dark" ? "text-slate-300" : "text-slate-600"}`}>
          {t.haveAccount}{" "}
          <Link to="/login" className="text-pink-600 font-semibold">
            {t.login}
          </Link>
        </p>
      </div>
    </main>
  );
}

