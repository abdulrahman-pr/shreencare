import { Link } from "react-router-dom";
import { useMemo } from "react";
import { useStore } from "../context/StoreContext";
import { formatPrice, getDiscountedPrice } from "../lib/format";

export default function CartPage({ lang, theme }) {
  const { cart, products, removeFromCart, setCartQty, clearCart } = useStore();

  const items = useMemo(() => {
    return cart
      .map((ci) => {
        const product = products.find((p) => p.id === ci.productId);
        if (!product) return null;
        return { ...ci, product };
      })
      .filter(Boolean);
  }, [cart, products]);

  const total = useMemo(() => {
    return items.reduce(
      (sum, i) =>
        sum + getDiscountedPrice(i.product.price, i.product.discountPercent) * i.qty,
      0
    );
  }, [items]);

  const t =
    lang === "ar"
      ? {
          title: "السلة",
          emptyTitle: "السلة فاضية",
          emptyDesc: "ابدأي تسوقي وارجعي ضيفي المنتجات اللي عجبتك.",
          back: "رجوع للمنتجات",
          qty: "الكمية",
          remove: "حذف",
          total: "الإجمالي",
          clear: "تفريغ السلة",
        }
      : {
          title: "Cart",
          emptyTitle: "Your cart is empty",
          emptyDesc: "Browse products and add your favorites.",
          back: "Back to products",
          qty: "Qty",
          remove: "Remove",
          total: "Total",
          clear: "Clear cart",
        };

  return (
    <main className="pt-24 sm:pt-28 px-4 sm:px-6 lg:px-8 animate-in fade-in duration-300">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <h1 className={`text-3xl sm:text-4xl font-semibold ${theme === "dark" ? "text-white" : ""}`}>{t.title}</h1>
          {items.length > 0 && (
            <button
              type="button"
              onClick={clearCart}
              className="rounded-full px-4 py-2 text-sm font-semibold border border-slate-200 bg-white hover:bg-slate-50 transition-colors"
            >
              {t.clear}
            </button>
          )}
        </div>

        {items.length === 0 ? (
          <div className={`mt-6 rounded-2xl border p-6 ${theme === "dark" ? "border-slate-700 bg-slate-900" : "border-slate-200 bg-white"}`}>
            <div className={`text-xl font-semibold ${theme === "dark" ? "text-white" : "text-slate-900"}`}>
              {t.emptyTitle}
            </div>
            <p className={`mt-2 ${theme === "dark" ? "text-slate-300" : "text-slate-600"}`}>{t.emptyDesc}</p>
            <Link
              to="/#products"
              className="inline-flex mt-4 rounded-full px-5 py-2.5 text-sm font-semibold bg-slate-900 text-white hover:bg-slate-800 transition-colors"
            >
              {t.back}
            </Link>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-4">
              {items.map((i) => (
                <div
                  key={i.productId}
                  className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 flex gap-4"
                >
                  <div className="w-24 h-24 rounded-xl bg-slate-50 overflow-hidden flex-shrink-0">
                    {i.product.images?.[0] ? (
                      <img
                        src={i.product.images?.[0]}
                        alt={i.product.name}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    ) : (
                      <div
                        className="w-full h-full bg-white"
                        aria-label="No product image"
                      />
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h3 className="font-semibold text-slate-900 truncate">
                          {i.product.name}
                        </h3>
                        <div className="text-slate-600 text-sm mt-1">
                          {Number(i.product.discountPercent || 0) > 0 ? (
                            <>
                              <span className="line-through text-slate-400 mr-2">
                                {formatPrice(i.product.price, i.product.currency, lang)}
                              </span>
                              <span className="text-pink-600 font-semibold">
                                {formatPrice(
                                  getDiscountedPrice(
                                    i.product.price,
                                    i.product.discountPercent
                                  ),
                                  i.product.currency,
                                  lang
                                )}
                              </span>
                            </>
                          ) : (
                            formatPrice(i.product.price, i.product.currency, lang)
                          )}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(i.productId)}
                        className="text-sm font-semibold text-rose-600 hover:text-rose-700"
                      >
                        {t.remove}
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between gap-3 flex-wrap">
                      <label className="text-sm text-slate-600">
                        {t.qty}
                        <input
                          type="number"
                          min={1}
                          value={i.qty}
                          onChange={(e) => setCartQty(i.productId, e.target.value)}
                          className="ml-3 w-20 rounded-lg border border-slate-200 px-3 py-2 text-slate-900 bg-white"
                        />
                      </label>

                      <div className="font-semibold text-slate-900">
                        {formatPrice(
                          getDiscountedPrice(
                            i.product.price,
                            i.product.discountPercent
                          ) * i.qty,
                          i.product.currency,
                          lang
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <aside className="rounded-2xl border border-slate-200 bg-white p-5 h-fit">
              <div className="text-slate-600 text-sm">{t.total}</div>
              <div className="text-2xl font-semibold text-slate-900 mt-1">
                {formatPrice(total, "EGP", lang)}
              </div>
              <button
                type="button"
                className="mt-4 w-full rounded-xl px-5 py-3 text-sm font-semibold bg-pink-600 text-white hover:bg-pink-500 transition-colors"
              >
                {lang === "ar" ? "إتمام الشراء" : "Checkout"}
              </button>
              <p className="text-xs text-slate-500 mt-3">
                {lang === "ar"
                  ? "دي تجربة بسيطة للسلة. هنضيف الدفع بعدين."
                  : "Simple cart demo. Checkout flow can be added next."}
              </p>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}

