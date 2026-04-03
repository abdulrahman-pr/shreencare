import { ChevronLeft, ChevronRight, ShoppingBag } from "lucide-react";
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  formatPrice,
  getDiscountedPrice,
  getLocalizedDescription,
} from "../lib/format";
import { useStore } from "../context/StoreContext";
import { useScrollAnimation } from "../hooks/useScrollAnimation";

export default function ProductCard({ product, lang, theme }) {
  const { addToCart } = useStore();
  const { ref, isVisible } = useScrollAnimation();
  const images = useMemo(() => {
    const list = Array.isArray(product.images) ? product.images : [];
    return list.length ? list : [];
  }, [product.images]);
  const [idx, setIdx] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [showNotification, setShowNotification] = useState(false);

  function prev() {
    setIdx((i) => (i - 1 + images.length) % images.length);
  }
  function next() {
    setIdx((i) => (i + 1) % images.length);
  }

  const t = lang === "ar"
    ? {
        add: "إضافة للسلة",
        price: "السعر",
        inStock: "متوفر",
        outOfStock: "نفد من المخزن",
        showMore: "عرض المزيد",
        showLess: "عرض أقل",
      }
    : {
        add: "Add to cart",
        price: "Price",
        inStock: "In stock",
        outOfStock: "Out of stock",
        showMore: "Show more",
        showLess: "Show less",
      };
  const localizedDescription = getLocalizedDescription(product, lang);
  const isLongDescription = (localizedDescription || "").length > 110;
  const discountedPrice = getDiscountedPrice(product.price, product.discountPercent);
  const hasDiscount = Number(product.discountPercent || 0) > 0;

  return (
    <div 
      ref={ref}
      className={`rounded-2xl border shadow-[0_10px_30px_rgba(2,6,23,0.06)] overflow-visible relative transition-all duration-700 transform ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      } ${
        theme === "dark" ? "border-slate-700 bg-slate-900" : "border-slate-200 bg-white"
      }`}
    >
      <div className="relative aspect-[4/3] bg-white">
        {images.length > 0 ? (
          <img
            src={images[idx]}
            alt={product.name}
            className="absolute inset-0 w-full h-full object-contain p-2 animate-fadeIn"
            loading="lazy"
            key={idx}
          />
        ) : (
          <div
            className="absolute inset-0 bg-white border-b border-slate-100"
            aria-label="No product image"
          />
        )}

        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={prev}
              className="absolute top-1/2 -translate-y-1/2 left-3 inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/80 backdrop-blur border border-slate-200 hover:bg-white transition-colors"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-5 h-5 text-slate-800" />
            </button>
            <button
              type="button"
              onClick={next}
              className="absolute top-1/2 -translate-y-1/2 right-3 inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/80 backdrop-blur border border-slate-200 hover:bg-white transition-colors"
              aria-label="Next image"
            >
              <ChevronRight className="w-5 h-5 text-slate-800" />
            </button>

            <div className="absolute bottom-3 left-0 right-0 flex items-center justify-center gap-1.5">
              {images.map((_, i) => (
                <span
                  key={i}
                  className={`h-1.5 rounded-full transition-all ${
                    i === idx ? "w-6 bg-white" : "w-2.5 bg-white/60"
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <Link
            to={`/product/${product.id}`}
            className={`text-base sm:text-lg font-semibold truncate w-full hover:text-pink-600 ${
              theme === "dark" ? "text-white" : "text-slate-900"
            }`}
          >
            {product.name} {" - "}
            <span className={`${theme === "dark" ? "text-slate-400" : "text-slate-500"}`}>{product.brand || "SHREENcare"}</span>
          </Link>
        </div>

        {/* Description */}
        <p
          className={`mt-2 text-sm leading-relaxed ${theme === "dark" ? "text-slate-300" : "text-slate-600"}`}
          style={
            expanded
              ? undefined
              : {
                  display: "-webkit-box",
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: "vertical",
                  overflow: "hidden",
                }
          }
        >
          {localizedDescription}
        </p>
        {isLongDescription && (
          <button
            type="button"
            onClick={() => setExpanded((s) => !s)}
            className="mt-1 text-xs font-semibold text-pink-500 hover:text-pink-400"
          >
            {expanded ? t.showLess : t.showMore}
          </button>
        )}

        <div className="mt-2">
          {product.inStock !== false ? (
            <span className="inline-flex text-xs font-semibold rounded-full px-2.5 py-1 bg-emerald-50 text-emerald-700">
              {t.inStock}
            </span>
          ) : (
            <span className="inline-flex text-xs font-semibold rounded-full px-2.5 py-1 bg-rose-50 text-rose-700">
              {t.outOfStock}
            </span>
          )}
        </div>

        <div className="mt-4 flex items-center justify-between gap-3">
          <div className="text-sm">
            <div className={`${theme === "dark" ? "text-slate-400" : "text-slate-500"}`}>{t.price}</div>
            {hasDiscount ? (
              <div className="flex flex-col">
                <span className="text-slate-400 line-through text-xs">
                  {formatPrice(product.price, product.currency, lang)}
                </span>
                <span className="font-semibold text-pink-600">
                  {formatPrice(discountedPrice, product.currency, lang)}
                </span>
              </div>
            ) : (
              <div className={`font-semibold ${theme === "dark" ? "text-white" : "text-slate-900"}`}>
                {formatPrice(product.price, product.currency, lang)}
              </div>
            )}
          </div>

          <button
            type="button"
            disabled={product.inStock === false}
            onClick={() => {
              addToCart(product.id);
              setShowNotification(true);
              setTimeout(() => setShowNotification(false), 2000);
            }}
            className={`inline-flex items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
              product.inStock === false
                ? "bg-slate-300 text-slate-500 cursor-not-allowed"
                : "bg-slate-900 text-white hover:bg-slate-800"
            }`}
          >
            <ShoppingBag className="w-4 h-4" />
            <span>{t.add}</span>
          </button>
        </div>
      </div>

      {showNotification && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 bg-green-500 text-white px-6 py-3 rounded-full text-sm font-semibold animate-bounce z-50 shadow-lg">
          ✓ {lang === "ar" ? "تم الإضافة للسلة" : "Added to cart"}
        </div>
      )}
    </div>
  );
}

