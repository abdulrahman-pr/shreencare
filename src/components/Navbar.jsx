import { Menu, Moon, Sun, X, ShoppingBag } from "lucide-react";
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useStore } from "../context/StoreContext";
import { useAuth } from "../context/AuthContext";

export default function Navbar({
  scrolled,
  lang,
  theme,
  onToggleLang,
  onToggleTheme,
  searchQuery,
  onSearchChange,
}) {
  const [mobileMenuIsOpen, setMobileMenuIsOpen] = useState(false);
  const { cart, products } = useStore();
  const { currentUser, isAdmin, signOut } = useAuth();
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  const t = {
    en: {
      products: "Products",
      newArrivals: "New Arrivals",
      cart: "Cart",
      admin: "Admin",
      login: "Login",
      signup: "Sign up",
      logout: "Logout",
      darkMode: "Dark",
      discover: "Discover",
      search: "Search products...",
      changeLang: "العربية",
    },
    ar: {
      products: "المنتجات",
      newArrivals: "وصل حديثا",
      cart: "السلة",
      admin: "الأدمن",
      login: "دخول",
      signup: "تسجيل",
      logout: "خروج",
      darkMode: "الوضع الداكن",
      discover: "اكتشف",
      search: "دور على منتج...",
      changeLang: "English",
    },
  }[lang];

  const suggestions = useMemo(() => {
    const q = (searchQuery || "").trim().toLowerCase();
    if (!q) return [];
    const startsWithQuery = (text) => {
      const value = (text || "").toLowerCase();
      if (value.startsWith(q)) return true;
      return value.split(/\s+/).some((part) => part.startsWith(q));
    };
    return products
      .filter((p) => startsWithQuery(p.name) || startsWithQuery(p.brand))
      .slice(0, 6);
  }, [products, searchQuery]);

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? theme === "dark"
            ? "bg-slate-950/90 backdrop-blur-lg border-b border-slate-800"
            : "bg-white/85 backdrop-blur-lg border-b border-slate-200"
          : theme === "dark"
          ? "bg-slate-950/70 backdrop-blur-sm"
          : "bg-white/55 backdrop-blur-sm"
      }`}
      dir={lang === "ar" ? "rtl" : "ltr"}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-14 sm:h-16 md:h-20">
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-pink-500 to-rose-400 shadow-[0_12px_24px_rgba(236,72,153,0.25)] grid place-items-center text-white">
              <span
                className="text-sm sm:text-base"
                style={{ fontFamily: '"Brush Script MT", "Segoe Script", cursive' }}
              >
                sh
              </span>
            </div>
            <span className={`text-lg sm:text-xl md:text-2xl font-semibold tracking-wide ${theme === "dark" ? "text-white" : "text-slate-900"}`}>
              SHREENcare
            </span>
          </Link>

          {/* Right-side links + CTA */}
          <div className="flex items-center gap-3 lg:gap-5">
            <div className="hidden md:block w-44 lg:w-56">
              <div className="relative">
                <input
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder={t.search}
                  className={`w-full rounded-full border px-4 py-2 text-sm outline-none focus:border-pink-300 ${
                    theme === "dark"
                      ? "border-slate-700 bg-slate-900 text-white"
                      : "border-slate-200 bg-white text-slate-900"
                  }`}
                />
                {suggestions.length > 0 && (
                  <div className={`absolute top-11 left-0 right-0 rounded-xl border shadow-lg z-50 p-1 ${
                    theme === "dark"
                      ? "border-slate-700 bg-slate-900"
                      : "border-slate-200 bg-white"
                  }`}>
                    {suggestions.map((item) => (
                      <a
                        key={item.id}
                        href="/#all-products"
                        onClick={() => onSearchChange(item.name)}
                        className={`block rounded-lg px-3 py-2 ${
                          theme === "dark" ? "hover:bg-slate-800" : "hover:bg-slate-50"
                        }`}
                      >
                        <div className={`text-sm font-medium truncate ${theme === "dark" ? "text-white" : "text-slate-900"}`}>
                          {item.name}
                        </div>
                        <div className="text-xs text-slate-500 truncate">
                          {item.brand || "SHREENcare"}
                        </div>
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="flex items-center space-x-4 lg:space-x-6">
              <a href="/#products" className={`hidden md:block ${theme === "dark" ? "text-slate-200 hover:text-white" : "text-slate-900/80 hover:text-slate-900"} text-sm lg:text-base`}>
                {t.products}
              </a>
              <a href="/#new-arrivals" className={`hidden md:block ${theme === "dark" ? "text-slate-200 hover:text-white" : "text-slate-900/80 hover:text-slate-900"} text-sm lg:text-base`}>
                {t.newArrivals}
              </a>
              <Link to="/cart" className={`relative ${theme === "dark" ? "text-slate-200 hover:text-white" : "text-slate-900/80 hover:text-slate-900"} text-sm lg:text-base`}>
                <ShoppingBag className="w-5 h-5 lg:w-6 lg:h-6" />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-4 min-w-5 h-5 px-1 rounded-full bg-pink-600 text-white text-[10px] leading-5 text-center">
                    {cartCount}
                  </span>
                )}
              </Link>
              {isAdmin ? (
                <Link to="/admin" className={`${theme === "dark" ? "text-slate-200 hover:text-white" : "text-slate-900/80 hover:text-slate-900"} text-sm lg:text-base`}>
                  {t.admin}
                </Link>
              ) : null}
            </div>

            <a
              href="/#products"
              className="hidden md:inline-flex items-center justify-center rounded-full px-4 py-2 text-sm lg:text-base font-medium bg-blue-500 text-white hover:bg-blue-400 transition-colors shadow-[0_0_0_1px_rgba(59,130,246,0.2)]"
            >
              {t.discover}
            </a>

            <button
              type="button"
              onClick={onToggleLang}
              className={`hidden md:inline-flex items-center justify-center rounded-full px-4 py-2 text-sm font-medium border transition-colors ${
                theme === "dark"
                  ? "border-slate-700 bg-slate-900 text-white hover:bg-slate-800"
                  : "border-slate-200 bg-white text-slate-900 hover:bg-slate-50"
              }`}
              aria-label="Change language"
            >
              {lang === "en" ? "العربية" : "EN"}
            </button>
            <button
              type="button"
              onClick={onToggleTheme}
              className={`inline-flex items-center justify-center rounded-full px-3 py-2 text-sm font-medium border transition-colors ${
                theme === "dark"
                  ? "border-slate-700 bg-slate-900 text-white hover:bg-slate-800"
                  : "border-slate-200 bg-white text-slate-900 hover:bg-slate-50"
              }`}
              aria-label="Toggle dark mode"
            >
              {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {currentUser ? (
              <button
                type="button"
                onClick={signOut}
                className="hidden md:inline-flex items-center justify-center rounded-full px-4 py-2 text-sm font-medium border border-slate-200 bg-white text-slate-900 hover:bg-slate-50 transition-colors"
              >
                {t.logout}
              </button>
            ) : (
              <>
                <Link to="/login" className="hidden md:inline-flex items-center justify-center rounded-full px-4 py-2 text-sm font-medium border border-slate-200 bg-white text-slate-900 hover:bg-slate-50 transition-colors">
                  {t.login}
                </Link>
                <Link to="/signup" className="hidden md:inline-flex items-center justify-center rounded-full px-4 py-2 text-sm font-medium bg-slate-900 text-white hover:bg-slate-800 transition-colors">
                  {t.signup}
                </Link>
              </>
            )}

            <button
              className="md:hidden p-2 text-slate-700 hover:text-slate-900 transition-colors"
              onClick={() => setMobileMenuIsOpen((prev) => !prev)}
            >
              {mobileMenuIsOpen ? (
                <X className="w-5 h-5 sm:w-6 sm:h-6 transition-transform duration-300 rotate-90" />
              ) : (
                <Menu className="w-5 h-5 sm:w-6 sm:h-6 transition-transform duration-300" />
              )}
            </button>
          </div>
        </div>
      </div>

      {mobileMenuIsOpen && (
        <>
          <div 
            className="fixed inset-0 top-16 z-30 md:hidden animate-in fade-in duration-200"
            onClick={() => setMobileMenuIsOpen(false)}
          />
          <div className="md:hidden fixed top-16 left-0 right-0 z-40 bg-white/95 backdrop-blur-lg border-b border-slate-200 animate-in fade-in slide-in-from-top-2 duration-300 ease-out dark:bg-slate-900/95 dark:border-slate-800">
            <div className="px-4 py-4 sm:py-6 space-y-3 sm:space-y-4 max-h-[calc(100vh-80px)] overflow-y-auto">
            <div className="relative">
              <input
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder={t.search}
                className={`w-full rounded-full border px-4 py-2 text-sm outline-none focus:border-pink-300 ${
                  theme === "dark"
                    ? "border-slate-700 bg-slate-900 text-white"
                    : "border-slate-200 bg-white text-slate-900"
                }`}
              />
              {suggestions.length > 0 && (
                <div className={`mt-2 rounded-xl border p-1 ${
                  theme === "dark"
                    ? "border-slate-700 bg-slate-900"
                    : "border-slate-200 bg-white"
                }`}>
                  {suggestions.map((item) => (
                    <a
                      key={item.id}
                      href="/#all-products"
                      onClick={() => {
                        onSearchChange(item.name);
                        setMobileMenuIsOpen(false);
                      }}
                      className={`block rounded-lg px-3 py-2 ${
                        theme === "dark" ? "hover:bg-slate-800" : "hover:bg-slate-50"
                      }`}
                    >
                      <div className={`text-sm font-medium truncate ${theme === "dark" ? "text-white" : "text-slate-900"}`}>
                        {item.name}
                      </div>
                      <div className="text-xs text-slate-500 truncate">
                        {item.brand || "SHREENcare"}
                      </div>
                    </a>
                  ))}
                </div>
              )}
            </div>
            <a
              href="/#products"
              onClick={() => setMobileMenuIsOpen(false)}
              className={`block ${theme === "dark" ? "text-slate-200 hover:text-white" : "text-slate-900/80 hover:text-slate-900"} text-sm lg:text-base`}
            >
              {t.products}
            </a>
            <a
              href="/#new-arrivals"
              onClick={() => setMobileMenuIsOpen(false)}
              className={`block ${theme === "dark" ? "text-slate-200 hover:text-white" : "text-slate-900/80 hover:text-slate-900"} text-sm lg:text-base`}
            >
              {t.newArrivals}
            </a>
            <Link
              to="/cart"
              onClick={() => setMobileMenuIsOpen(false)}
              className={`flex items-center gap-2 ${theme === "dark" ? "text-slate-200 hover:text-white" : "text-slate-900/80 hover:text-slate-900"} text-sm lg:text-base`}
            >
              <ShoppingBag className="w-5 h-5" />
              {t.cart} {cartCount > 0 ? `(${cartCount})` : ""}
            </Link>
            {isAdmin ? (
              <Link
                to="/admin"
                onClick={() => setMobileMenuIsOpen(false)}
                className={`block ${theme === "dark" ? "text-slate-200 hover:text-white" : "text-slate-900/80 hover:text-slate-900"} text-sm lg:text-base`}
              >
                {t.admin}
              </Link>
            ) : null}
            {currentUser ? (
              <button
                type="button"
                onClick={() => {
                  signOut();
                  setMobileMenuIsOpen(false);
                }}
                className={`inline-flex w-full items-center justify-center rounded-full px-4 py-2 text-sm font-medium border transition-colors ${
                  theme === "dark"
                    ? "border-slate-700 bg-slate-800 text-white hover:bg-slate-700"
                    : "border-slate-200 bg-white text-slate-900 hover:bg-slate-50"
                }`}
              >
                {t.logout}
              </button>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={() => setMobileMenuIsOpen(false)}
                  className={`inline-flex w-full items-center justify-center rounded-full px-4 py-2 text-sm font-medium border transition-colors ${
                    theme === "dark"
                      ? "border-slate-700 bg-slate-800 text-white hover:bg-slate-700"
                      : "border-slate-200 bg-white text-slate-900 hover:bg-slate-50"
                  }`}
                >
                  {t.login}
                </Link>
                <Link
                  to="/signup"
                  onClick={() => setMobileMenuIsOpen(false)}
                  className={`inline-flex w-full items-center justify-center rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    theme === "dark"
                      ? "bg-blue-600 text-white hover:bg-blue-700"
                      : "bg-slate-900 text-white hover:bg-slate-800"
                  }`}
                >
                  {t.signup}
                </Link>
              </>
            )}

            <a
              href="/#products"
              onClick={() => setMobileMenuIsOpen(false)}
              className="inline-flex w-full items-center justify-center rounded-full px-4 py-2 text-sm font-medium bg-blue-500 text-white hover:bg-blue-400 transition-colors"
            >
              {t.discover}
            </a>

            <button
              type="button"
              onClick={() => {
                onToggleLang();
              }}
              className={`inline-flex w-full items-center justify-center rounded-full px-4 py-2 text-sm font-medium border transition-colors ${
                theme === "dark"
                  ? "border-slate-700 bg-slate-800 text-white hover:bg-slate-700"
                  : "border-slate-200 bg-white text-slate-900 hover:bg-slate-50"
              }`}
            >
              {lang === "en" ? "العربية" : "EN"}
            </button>
          </div>
        </div>
        </>
      )}
    </nav>
  );
}
