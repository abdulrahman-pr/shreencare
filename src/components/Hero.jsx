import { ArrowRight, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { useStore } from "../context/StoreContext";

function CosmeticsIllustration() {
  return (
    <svg
      viewBox="0 0 520 420"
      width="100%"
      height="100%"
      role="img"
      aria-label="Cosmetics illustration"
    >
      <defs>
        <linearGradient id="g-pink" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FB7185" />
          <stop offset="1" stopColor="#A78BFA" />
        </linearGradient>
        <linearGradient id="g-cyan" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#22D3EE" />
          <stop offset="1" stopColor="#60A5FA" />
        </linearGradient>
        <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="16" stdDeviation="18" floodColor="#EC4899" floodOpacity="0.18" />
        </filter>
      </defs>

      {/* Base glow */}
      <ellipse cx="260" cy="350" rx="160" ry="46" fill="#FCE7F3" />
      <ellipse cx="260" cy="350" rx="120" ry="30" fill="#E0F2FE" opacity="0.65" />

      <g filter="url(#shadow)">
        {/* Bottle 1 (serum) */}
        <g>
          <rect x="145" y="135" width="52" height="158" rx="26" fill="url(#g-pink)" opacity="0.95" />
          <rect x="158" y="110" width="26" height="40" rx="12" fill="url(#g-cyan)" opacity="0.9" />
          <rect x="150" y="150" width="42" height="118" rx="18" fill="#FFFFFF" opacity="0.18" />
          <circle cx="171" cy="205" r="8" fill="#FDE68A" opacity="0.8" />
        </g>

        {/* Bottle 2 (cream jar) */}
        <g>
          <rect x="235" y="150" width="110" height="135" rx="55" fill="url(#g-cyan)" opacity="0.92" />
          <rect x="222" y="115" width="136" height="58" rx="29" fill="url(#g-pink)" opacity="0.95" />
          <rect x="245" y="190" width="66" height="70" rx="33" fill="#FFFFFF" opacity="0.2" />
          <path
            d="M260 165c10-12 35-12 45 0"
            fill="none"
            stroke="#fff"
            strokeOpacity="0.45"
            strokeWidth="6"
            strokeLinecap="round"
          />
        </g>

        {/* Lipstick tube */}
        <g>
          <path
            d="M345 155c18-14 42-2 43 18l2 140c1 18-17 29-33 20l-55-31c-14-8-16-26-4-36l47-81z"
            fill="url(#g-pink)"
            opacity="0.94"
          />
          <rect x="361" y="185" width="26" height="190" rx="13" fill="#FFFFFF" opacity="0.18" />
          <path
            d="M368 145l32 18"
            stroke="#fff"
            strokeOpacity="0.5"
            strokeWidth="8"
            strokeLinecap="round"
          />
        </g>
      </g>

      {/* Small sparkles */}
      <g opacity="0.9">
        <path d="M115 110l8 22 22 8-22 8-8 22-8-22-22-8 22-8 8-22z" fill="#FBCFE8" />
        <path d="M430 95l6 16 16 6-16 6-6 16-6-16-16-6 16-6 6-16z" fill="#A5F3FC" />
        <circle cx="90" cy="250" r="7" fill="#FDE68A" />
        <circle cx="450" cy="260" r="6" fill="#93C5FD" />
      </g>
    </svg>
  );
}

export default function Hero({ lang, theme }) {
  const { heroImages, heroContent } = useStore();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    function handleMouseMove(e) {
      setMousePosition({ x: e.clientX, y: e.clientY });
    }

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  function handleButtonClick(e, href) {
    e.preventDefault();
    window.location.href = href;
  }

  const copy = {
    en: {
      badge: "Be beautiful.. be SHREEN",
      h1a: heroContent?.h1a?.trim() || "Find Your Next Skincare Favorite",
      h1b: heroContent?.h1b?.trim() || "Shop Makeup That Feels Like You",
      p: heroContent?.p?.trim() || "Welcome to a cosmetics store made for real routines. Discover skincare and makeup picks with ingredient clarity, trusted reviews, and curated bundles that help you build a glow you can stick with. Whether you want hydration, radiance, or a fresh look, we make it simple to shop your perfect match.",
      primary: "Shop Now",
      secondary: "Discover Brands",
      b1: "Fast shipping",
      b2: "Real reviews",
      b3: "Starter bundles",
      cardToday: "Today’s picks",
      cardCombo: "Hydration + glow combo",
      cardNewDrops: "New drops weekly",
    },
    ar: {
      badge: "Be beautiful.. be SHREEN",
      h1a: heroContent?.h1a?.trim() || "اختاري الروتين اللي يناسب بشرتك",
      h1b: heroContent?.h1b?.trim() || "وتسوّقي مكياج على ذوقك",
      p: heroContent?.p?.trim() || "أهلاً بيكي في متجر تجميل معمول على قد روتينك اليومي. هتلاقي سكين كير ومكياج بمكوّنات واضحة، تقييمات حقيقية، وباكدجات جاهزة تساعدك توصّلي للجلُو اللي بتحبيه. سواء محتاجة ترطيب، نضارة، أو لوك جديد… إحنا مخلّين اختيارك أسهل وأسرع.",
      primary: "تسوّقي الآن",
      secondary: "اكتشفي البراندات",
      b1: "شحن سريع",
      b2: "تقييمات حقيقية",
      b3: "باكدجات بداية",
      cardToday: "اختيارات النهارده",
      cardCombo: "ترطيب + جلُو",
      cardNewDrops: "نزل جديد كل أسبوع",
    },
  }[lang];

  return (
    <section
      className={`relative min-h-screen flex items-center justify-center pt-16 sm:pt-20 px-4 sm:px-6 lg:px-8 overflow-hidden ${theme === "dark" ? "bg-slate-950" : "bg-white"
        }`}
    >
      {/* {((theme === "dark" ? heroImages.dark : heroImages.light) || "") && (
        <div
          className="absolute inset-0 bg-cover bg-center opacity-70"
          style={{
            backgroundImage: `url(${theme === "dark" ? heroImages.dark : heroImages.light})`,
          }}
        />
      )} */}
      <div
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          background: `radial-gradient(650px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(236, 72, 153, 0.18), transparent 40%),
            radial-gradient(700px circle at ${mousePosition.x / 2}px ${mousePosition.y / 2}px, rgba(34, 211, 238, 0.14), transparent 45%)`,
        }}
      />

      <div className="absolute top-20 left-4 sm:left-10 w-48 sm:w-72 h-48 sm:h-72 bg-pink-500/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 right-4 sm:right-10 w-64 sm:w-96 h-64 sm:h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse delay-1000" />

      <div className="max-w-7xl mx-auto text-center relative w-full">
        <div
          className={`max-w-7xl mx-auto flex flex-col lg:grid lg:grid-cols-2 text-center ${lang === "ar" ? "lg:text-right" : "lg:text-left"
            } gap-6 sm:gap-8 lg:gap-12 items-center relative`}
        >
          <div>
            <div className="inline-flex items-center space-x-2 px-3 sm:px-4 py-2 bg-pink-500/10 border border-pink-500/20 rounded-full mb-4 sm:mb-6">
              <Sparkles className="w-4 h-4 text-pink-500" />
              <span className={`text-xs sm:text-sm ${theme === "dark" ? "text-pink-200" : "text-pink-700"}`}>{copy.badge}</span>
            </div>

            <h1 className="text-5xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-semibold mb-4 sm:mb-6 leading-tight">
              <span className={`bg-gradient-to-r ${theme === "dark" ? "from-white via-pink-300 to-amber-200" : "from-slate-900 via-pink-500 to-amber-400"} bg-clip-text text-transparent block mb-1 sm:mb-2`}>
                {copy.h1a}
              </span>
              <span className="bg-gradient-to-b from-pink-600 via-rose-600 to-pink-500 bg-clip-text text-transparent block mb-1 sm:mb-2">
                {copy.h1b}
              </span>
            </h1>

            <p className={`text-md sm:text-base lg:text-lg max-w-2xl mx-auto lg:mx-0 mb-6 sm:mb-8 leading-relaxed ${theme === "dark" ? "text-slate-300" : "text-slate-600"}`}>
              {copy.p}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4 mb-8 sm:mb-12">
              <a
                href="#products"

                className="group w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-linear-to-b from-pink-600 to-rose-400 rounded-lg font-semibold text-sm sm:text-base flex items-center justify-center space-x-2 text-white shadow-[0_16px_40px_rgba(236,72,153,0.25)] transition-all duration-200 hover:scale-105 active:scale-95"
              >
                <span>{copy.primary}</span>
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-500 group-hover:translate-x-1" />
              </a>

              <a
                href="/#brands"
                onClick={(e) => handleButtonClick(e, "/#brands")}
                className={`group w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 backdrop-blur-sm border rounded-lg font-semibold text-sm sm:text-base flex items-center justify-center space-x-2 transition-all duration-200 ${theme === "dark" ? "bg-slate-900 border-slate-700 hover:bg-slate-800 text-white" : "bg-white border-slate-200 hover:bg-slate-50 text-slate-900"
                  }`}
              >
                <span>{copy.secondary}</span>
              </a>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-6">
              <div className="flex items-center gap-2 text-slate-700">
                <span className="w-2.5 h-2.5 rounded-full bg-pink-500" />
                <span className="text-sm sm:text-base">{copy.b1}</span>
              </div>
              <div className="flex items-center gap-2 text-slate-700">
                <span className="w-2.5 h-2.5 rounded-full bg-cyan-500" />
                <span className="text-sm sm:text-base">{copy.b2}</span>
              </div>
              <div className="flex items-center gap-2 text-slate-700">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                <span className="text-sm sm:text-base">{copy.b3}</span>
              </div>
            </div>
          </div>

          <div className="relative order-2 w-full">
            <div className="relative bg-white/80 backdrop-blur-xl rounded-2xl p-3 sm:p-4 shadow-[0_20px_80px_rgba(236,72,153,0.10)] border border-pink-200/60">
              <div className="bg-gradient-to-br from-rose-50 via-white to-cyan-50 rounded-xl overflow-hidden h-[320px] sm:h-[420px] lg:h-[520px] border border-slate-100 relative">
                <div className="absolute -top-16 -left-16 w-44 h-44 rounded-full bg-pink-200/60 blur-3xl" />
                <div className="absolute -bottom-20 -right-16 w-52 h-52 rounded-full bg-cyan-200/50 blur-3xl" />

                <div className="absolute inset-0 flex items-center justify-center p-4">
                  <div className="w-full h-full max-w-[520px] max-h-[520px]">
                    <CosmeticsIllustration />
                  </div>
                </div>

                <div className="absolute bottom-4 left-4 right-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                  <div className="rounded-2xl bg-white/70 backdrop-blur border border-slate-200 px-4 py-3">
                    <p className="text-sm text-slate-600">{copy.cardToday}</p>
                    <p className="font-semibold text-slate-900">{copy.cardCombo}</p>
                  </div>
                  <div className="rounded-full bg-white/80 backdrop-blur border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-800">
                    {copy.cardNewDrops}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
