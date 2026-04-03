import { useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { useStore } from "../context/StoreContext";
import {
  formatPrice,
  getDiscountedPrice,
  getLocalizedDescription,
} from "../lib/format";
import { useAuth } from "../context/AuthContext";

export default function ProductPage({ lang, theme }) {
  const { productId } = useParams();
  const { products, reviews, addReview } = useStore();
  const { currentUser } = useAuth();
  const product = useMemo(
    () => products.find((p) => p.id === productId) || null,
    [products, productId]
  );
  const productReviews = useMemo(
    () => reviews.filter((r) => r.productId === productId),
    [reviews, productId]
  );
  const localizedDescription = getLocalizedDescription(product, lang);

  const [form, setForm] = useState({
    accountName: currentUser?.name || "",
    rating: 5,
    comment: "",
    avatar: "",
  });

  if (!product) {
    return (
      <main className="pt-28 px-4 sm:px-6 lg:px-8">
        <div className={`${theme === "dark" ? "text-slate-300" : "text-slate-600"} max-w-4xl mx-auto`}>Product not found.</div>
      </main>
    );
  }

  async function onPickAvatar(e) {
    const files = e.target.files;
    if (!files?.length) return;
    const file = files[0];
    const reader = new FileReader();
    reader.onload = () => setForm((s) => ({ ...s, avatar: String(reader.result) }));
    reader.readAsDataURL(file);
    e.target.value = "";
  }

  function onSubmit(e) {
    e.preventDefault();
    addReview({
      productId,
      accountName: form.accountName || currentUser?.name || "Guest",
      rating: form.rating,
      comment: form.comment,
      avatar: form.avatar,
    });
    setForm((s) => ({ ...s, comment: "", rating: 5 }));
  }

  return (
    <main className="pt-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className={`rounded-2xl border p-5 ${theme === "dark" ? "border-slate-700 bg-slate-900" : "border-slate-200 bg-white"}`}>
            <div className="aspect-square bg-white rounded-xl overflow-hidden">
              {product.images?.[0] ? (
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="w-full h-full object-contain"
                />
              ) : (
                <div className="w-full h-full bg-white" />
              )}
            </div>
          </div>
          <div>
            <h1 className={`text-3xl font-semibold ${theme === "dark" ? "text-white" : "text-slate-900"}`}>
              {product.name} - {product.brand || "SHREENcare"}
            </h1>
            <p className={`mt-3 ${theme === "dark" ? "text-slate-300" : "text-slate-600"}`}>{localizedDescription}</p>
            <div className="mt-4">
              {Number(product.discountPercent || 0) > 0 ? (
                <div className="space-y-1">
                  <div className="text-slate-400 line-through">
                    {formatPrice(product.price, product.currency, lang)}
                  </div>
                  <div className="text-2xl font-semibold text-pink-600">
                    {formatPrice(
                      getDiscountedPrice(product.price, product.discountPercent),
                      product.currency,
                      lang
                    )}
                  </div>
                </div>
              ) : (
                <div className={`text-2xl font-semibold ${theme === "dark" ? "text-white" : "text-slate-900"}`}>
                  {formatPrice(product.price, product.currency, lang)}
                </div>
              )}
            </div>
          </div>
        </div>

        <section className="mt-12">
          <h2 className={`text-2xl font-semibold ${theme === "dark" ? "text-white" : "text-slate-900"}`}>Reviews</h2>
          <form onSubmit={onSubmit} className={`mt-4 rounded-2xl border p-5 space-y-3 ${theme === "dark" ? "border-slate-700 bg-slate-900" : "border-slate-200 bg-white"}`}>
            <input
              value={form.accountName}
              onChange={(e) => setForm((s) => ({ ...s, accountName: e.target.value }))}
              placeholder="Account name"
              className={`w-full rounded-xl border px-4 py-3 ${theme === "dark" ? "border-slate-700 bg-slate-950 text-white" : "border-slate-200"}`}
            />
            <input
              type="number"
              min={1}
              max={5}
              value={form.rating}
              onChange={(e) => setForm((s) => ({ ...s, rating: e.target.value }))}
              className={`w-full rounded-xl border px-4 py-3 ${theme === "dark" ? "border-slate-700 bg-slate-950 text-white" : "border-slate-200"}`}
            />
            <textarea
              value={form.comment}
              onChange={(e) => setForm((s) => ({ ...s, comment: e.target.value }))}
              rows={3}
              placeholder="Write comment"
              className={`w-full rounded-xl border px-4 py-3 ${theme === "dark" ? "border-slate-700 bg-slate-950 text-white" : "border-slate-200"}`}
            />
            <input type="file" accept="image/*" onChange={onPickAvatar} />
            <button className="rounded-xl px-5 py-3 bg-slate-900 text-white font-semibold">
              Submit review
            </button>
          </form>

          <div className="mt-6 space-y-4">
            {productReviews.map((r) => (
              <div
                key={r.id}
                className={`rounded-2xl border p-4 ${theme === "dark" ? "border-slate-700 bg-slate-900" : "border-slate-200 bg-white"}`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full overflow-hidden bg-slate-100">
                    {r.avatar ? (
                      <img
                        src={r.avatar}
                        alt={r.accountName}
                        className="w-full h-full object-cover blur-[2px]"
                      />
                    ) : (
                      <div className="w-full h-full bg-slate-200" />
                    )}
                  </div>
                  <div>
                    <div className={`font-semibold ${theme === "dark" ? "text-white" : "text-slate-900"}`}>{r.accountName}</div>
                    <div className="text-xs text-slate-500">Rating: {r.rating}/5</div>
                  </div>
                </div>
                <p className={`mt-3 ${theme === "dark" ? "text-slate-300" : "text-slate-700"}`}>{r.comment}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

