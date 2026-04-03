export function formatPrice(amount, currency = "EGP", lang = "en") {
  try {
    return new Intl.NumberFormat(lang === "ar" ? "ar-EG" : "en-US", {
      style: "currency",
      currency,
      maximumFractionDigits: 0,
    }).format(amount);
  } catch {
    return `${amount} ${currency}`;
  }
}

export function getDiscountedPrice(price, discountPercent) {
  const p = Number(price || 0);
  const d = Math.max(0, Math.min(100, Number(discountPercent || 0)));
  if (!d) return p;
  return Math.max(0, Math.round(p - (p * d) / 100));
}

export function getLocalizedDescription(product, lang) {
  if (lang === "ar" && product?.descriptionAr) return product.descriptionAr;
  return product?.description || "";
}

