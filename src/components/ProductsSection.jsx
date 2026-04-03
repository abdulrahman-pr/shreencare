import { useMemo, useRef, useState } from "react";
import ProductCard from "./ProductCard";
import { useStore } from "../context/StoreContext";
import { getLocalizedDescription } from "../lib/format";

export default function ProductsSection({ lang, theme, searchQuery }) {
  const { products, categories } = useStore();
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedBrand, setSelectedBrand] = useState("all");
  const filteredProductsRef = useRef(null);

  const t =
    lang === "ar"
      ? {
          title: "المنتجات",
          subtitle: "اختاري اللي يناسبك من السكين كير والمكياج.",
          filterTitle: "فلتر المنتجات",
          all: "الكل",
          shopByCategory: "تسوقي حسب الفئة",
          shopByBrand: "تسوقي حسب البراند",
          allProducts: "كل المنتجات",
          newArrivals: "وصل حديثا",
          noBrand: "بدون براند",
          empty: "لسه مفيش منتجات. روحي لصفحة الأدمن وضيفي أول منتج.",
        }
      : {
          title: "Products",
          subtitle: "Skincare and makeup picks curated for you.",
          filterTitle: "Filter products",
          all: "All",
          shopByCategory: "Shop by category",
          shopByBrand: "Shop by branding name",
          allProducts: "All products",
          newArrivals: "New arrivals",
          noBrand: "No brand",
          empty: "No products yet. Go to Admin and add your first product.",
        };

  const brands = useMemo(() => {
    const unique = new Set(
      products.map((p) => (p.brand || "").trim()).filter(Boolean)
    );
    return Array.from(unique);
  }, [products]);

  const filteredProducts = useMemo(() => {
    const q = (searchQuery || "").trim().toLowerCase();
    const startsWithQuery = (text) => {
      const value = (text || "").toLowerCase();
      if (!q) return true;
      if (value.startsWith(q)) return true;
      return value.split(/\s+/).some((part) => part.startsWith(q));
    };
    return products.filter((p) => {
      const byCategory =
        selectedCategory === "all" || p.category === selectedCategory;
      const byBrand = selectedBrand === "all" || (p.brand || "") === selectedBrand;
      const bySearch =
        !q ||
        startsWithQuery(p.name) ||
        startsWithQuery(p.description) ||
        startsWithQuery(p.descriptionAr) ||
        startsWithQuery(getLocalizedDescription(p, lang)) ||
        startsWithQuery(p.brand);
      return byCategory && byBrand && bySearch;
    });
  }, [products, selectedCategory, selectedBrand, searchQuery, lang]);

  const newArrivalProducts = useMemo(
    () => products.filter((p) => p.isNewArrival),
    [products]
  );

  function handleCategorySelect(categoryId) {
    setSelectedCategory(categoryId);
    const target = filteredProductsRef.current;
    if (!target) return;

    const startY = window.scrollY;
    const targetY = target.getBoundingClientRect().top + window.scrollY - 90;
    const distance = targetY - startY;
    const duration = 1000;
    const startTime = performance.now();
    const easeInOut = (t) =>
      t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;

    function step(now) {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      window.scrollTo(0, startY + distance * easeInOut(progress));
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  return (
    <section id="products" className={`py-16 sm:py-20 px-4 sm:px-6 lg:px-8 ${theme === "dark" ? "bg-slate-950" : ""}`}>
      <div className="max-w-7xl mx-auto">
        {/* 1) Shop by category */}
        <section id="categories" className="mb-14">
          <h3 className={`text-2xl sm:text-3xl font-semibold mb-5 ${theme === "dark" ? "text-white" : "text-slate-900"}`}>
            {t.shopByCategory}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleCategorySelect(cat.id)}
                className={`group relative rounded-3xl border overflow-hidden text-left shadow-[0_12px_30px_rgba(2,6,23,0.14)] ${
                  selectedCategory === cat.id
                    ? "border-pink-300"
                    : theme === "dark"
                    ? "border-slate-700"
                    : "border-slate-200"
                }`}
              >
                <div className="h-44 bg-white">
                  {cat.image ? (
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full bg-white" />
                  )}
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/20 to-transparent" />
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-3">
                  <div className="font-semibold text-white text-xl">{cat.name}</div>
                  <div className="mt-2 text-sm font-medium text-white/95">Shop now</div>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* 2) New arrivals */}
        <section id="new-arrivals" className="mb-14">
          <h3 className={`text-2xl sm:text-3xl font-semibold mb-5 ${theme === "dark" ? "text-white" : "text-slate-900"}`}>
            {t.newArrivals}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {newArrivalProducts.map((p) => (
              <ProductCard key={`nw-${p.id}`} product={p} lang={lang} />
            ))}
          </div>
        </section>

        {/* 3) Shop by branding name */}
        <section id="brands" className="mb-14">
          <h3 className={`text-2xl sm:text-3xl font-semibold mb-5 ${theme === "dark" ? "text-white" : "text-slate-900"}`}>
            {t.shopByBrand}
          </h3>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedBrand("all")}
              className={`rounded-full px-4 py-2 text-sm border ${
                selectedBrand === "all"
                  ? "bg-slate-900 text-white border-slate-900"
                  : theme === "dark"
                  ? "bg-slate-900 text-slate-200 border-slate-700 hover:bg-slate-800"
                  : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
              }`}
            >
              {t.all}
            </button>
            {brands.map((b) => (
              <button
                key={b}
                type="button"
                onClick={() => setSelectedBrand(b)}
                className={`rounded-full px-4 py-2 text-sm border ${
                  selectedBrand === b
                    ? "bg-slate-900 text-white border-slate-900"
                    : theme === "dark"
                    ? "bg-slate-900 text-slate-200 border-slate-700 hover:bg-slate-800"
                    : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                }`}
              >
                {b || t.noBrand}
              </button>
            ))}
          </div>
        </section>

        {/* 4) All products */}
        <div
          id="all-products"
          ref={filteredProductsRef}
          className="flex flex-col items-center text-center mb-10 sm:mb-14"
        >
          <h2 className={`text-4xl sm:text-5xl font-semibold ${theme === "dark" ? "text-white" : "text-slate-900"}`}>
            {t.allProducts}
          </h2>
          <p className={`mt-3 text-base sm:text-lg max-w-2xl ${theme === "dark" ? "text-slate-300" : "text-slate-600"}`}>
            {t.subtitle}
          </p>
        </div>

        <div className="mb-6">
          <div className={`text-sm font-semibold mb-2 ${theme === "dark" ? "text-slate-200" : "text-slate-700"}`}>
            {t.filterTitle}
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              className={`rounded-full px-4 py-2 text-sm border ${
                selectedCategory === "all"
                  ? "bg-slate-900 text-white border-slate-900"
                  : theme === "dark"
                  ? "bg-slate-900 text-slate-200 border-slate-700 hover:bg-slate-800"
                  : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
              }`}
            >
              {t.all}
            </button>
            {categories.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => handleCategorySelect(c.id)}
                className={`rounded-full px-4 py-2 text-sm border ${
                  selectedCategory === c.id
                    ? "bg-slate-900 text-white border-slate-900"
                    : theme === "dark"
                    ? "bg-slate-900 text-slate-200 border-slate-700 hover:bg-slate-800"
                    : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                }`}
              >
                {c.name}
              </button>
            ))}
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className={`max-w-2xl mx-auto rounded-2xl border p-6 text-center ${
            theme === "dark" ? "border-slate-700 bg-slate-900 text-slate-300" : "border-slate-200 bg-white text-slate-600"
          }`}>
            {t.empty}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((p) => (
              <ProductCard key={p.id} product={p} lang={lang} theme={theme} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

