import Navbar from "./components/Navbar";
import { Route, Routes } from "react-router-dom";
import HomePage from "./pages/HomePage";
import CartPage from "./pages/CartPage";
import AdminPage from "./pages/AdminPage";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import ProductPage from "./pages/ProductPage";
import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";

function App() {
  const [scrolled, setScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem("theme");
    return saved === "dark" ? "dark" : "light";
  });
  const [lang, setLang] = useState(() => {
    const saved = localStorage.getItem("lang");
    if (saved === "en" || saved === "ar") return saved;
    return "en";
  });

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 50);
    }

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    localStorage.setItem("lang", lang);
    document.documentElement.lang = lang === "ar" ? "ar-EG" : "en";
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  useEffect(() => {
    localStorage.setItem("theme", theme);
  }, [theme]);
  return (
    <div
      className={`min-h-screen overflow-hidden ${
        theme === "dark" ? "bg-slate-950 text-slate-100" : "bg-white text-slate-900"
      }`}
    >
      <Navbar
        scrolled={scrolled}
        lang={lang}
        theme={theme}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onToggleLang={() => setLang((p) => (p === "en" ? "ar" : "en"))}
        onToggleTheme={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
      />
      <Routes>
        <Route
          path="/"
          element={<HomePage lang={lang} theme={theme} searchQuery={searchQuery} />}
        />
        <Route path="/product/:productId" element={<ProductPage lang={lang} theme={theme} />} />
        <Route path="/cart" element={<CartPage lang={lang} theme={theme} />} />
        <Route path="/admin" element={<AdminPage lang={lang} theme={theme} />} />
        <Route path="/login" element={<LoginPage lang={lang} theme={theme} />} />
        <Route path="/signup" element={<SignupPage lang={lang} theme={theme} />} />
      </Routes>

      {/* WhatsApp Floating Button */}
      <div className="fixed bottom-6 right-6 z-40 w-14 h-14">
        <span className="absolute inset-0 rounded-full bg-green-500 opacity-30 animate-ping" />
        <span className="absolute inset-0 rounded-full border border-green-300 opacity-50 animate-wave" />
        <a
          href="https://wa.me/+201070674814"
          target="_blank"
          rel="noopener noreferrer"
          className="relative w-full h-full rounded-full bg-green-500 hover:bg-green-600 text-white shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center hover:scale-110"
          title="Contact us on WhatsApp"
        >
          <MessageCircle className="w-7 h-7" />
        </a>
      </div>
    </div>
  );
}

export default App;
