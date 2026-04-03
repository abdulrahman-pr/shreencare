import { db } from "./db";
import { isSupabaseEnabled, supabase } from "./supabase";

const isClient = typeof window !== "undefined";

/* -------------------- Helpers -------------------- */
function safeUUID() {
  if (typeof crypto !== "undefined" && crypto.randomUUID) return crypto.randomUUID();
  return Math.random().toString(36).substring(2);
}

function normalizeProduct(row) {
  return {
    id: row.id,
    name: row.name,
    description: row.description ?? "",
    descriptionAr: row.description_ar ?? "",
    images: Array.isArray(row.images) ? row.images : [],
    price: Number(row.price || 0),
    currency: row.currency || "EGP",
    category: row.category || "skin-care",
    brand: row.brand || "SHREENcare",
    isTrending: Boolean(row.is_trending),
    isNewArrival: Boolean(row.is_new_arrival),
    inStock: row.in_stock !== false,
    discountPercent: Number(row.discount_percent || 0),
    createdAt: Number(row.created_at || Date.now()),
    updatedAt: Number(row.updated_at || Date.now()),
  };
}

function toProductRow(product) {
  return {
    id: product.id,
    name: product.name,
    description: product.description ?? "",
    description_ar: product.descriptionAr ?? "",
    images: Array.isArray(product.images) ? product.images : [],
    price: Number(product.price || 0),
    currency: product.currency || "EGP",
    category: product.category || "skin-care",
    brand: product.brand || "SHREENcare",
    is_trending: Boolean(product.isTrending),
    is_new_arrival: Boolean(product.isNewArrival),
    in_stock: product.inStock !== false,
    discount_percent: Number(product.discountPercent || 0),
    created_at: Number(product.createdAt || Date.now()),
    updated_at: Number(product.updatedAt || Date.now()),
  };
}

/* -------------------- Products -------------------- */
export async function loadProducts() {
  if (isSupabaseEnabled && supabase) {
    const { data, error } = await supabase.from("products").select("*").order("updated_at", { ascending: false });
    if (!error && Array.isArray(data)) return data.map(normalizeProduct);
  }
  if (!isClient) return [];
  const products = await db.products.toArray();
  return products;
}

export async function saveProducts(products) {
  if (isSupabaseEnabled && supabase) {
    const rows = products.map(toProductRow);
    await supabase.from("products").upsert(rows, { onConflict: "id" });
  }
  if (!isClient) return;
  await db.products.clear();
  if (products.length) await db.products.bulkPut(products);
}

/* -------------------- Cart -------------------- */
export async function loadCart() {
  if (!isClient) return [];
  return db.cart.toArray();
}

export async function saveCart(cart) {
  if (!isClient) return;
  await db.cart.clear();
  if (cart.length) await db.cart.bulkPut(cart);
}

/* -------------------- Categories -------------------- */
export async function loadCategories() {
  if (isSupabaseEnabled && supabase) {
    const { data } = await supabase.from("categories").select("*");
    if (data) return data;
  }
  if (!isClient) return [];
  return db.categories.toArray();
}

export async function saveCategories(categories) {
  if (isSupabaseEnabled && supabase) {
    await supabase.from("categories").upsert(categories, { onConflict: "id" });
  }
  if (!isClient) return;
  await db.categories.clear();
  if (categories.length) await db.categories.bulkPut(categories);
}

/* -------------------- Reviews -------------------- */
export async function loadReviews() {
  if (isSupabaseEnabled && supabase) {
    const { data } = await supabase.from("reviews").select("*");
    if (data) return data;
  }
  if (!isClient) return [];
  return db.reviews.toArray();
}

export async function saveReviews(reviews) {
  if (isSupabaseEnabled && supabase) {
    await supabase.from("reviews").upsert(reviews, { onConflict: "id" });
  }
  if (!isClient) return;
  await db.reviews.clear();
  if (reviews.length) await db.reviews.bulkPut(reviews);
}

/* -------------------- Hero Section via Supabase -------------------- */
export async function loadHeroContent() {
  if (!isSupabaseEnabled || !supabase) {
    return { h1a: "", h1b: "", p: "", imageLight: "", imageDark: "", illustration: "" };
  }

  const { data, error } = await supabase.from("hero").select("*").eq("id", "main").single();
  if (!error && data) {
    return {
      h1a: data.h1a || "",
      h1b: data.h1b || "",
      p: data.p || "",
      imageLight: data.image_light || "",
      imageDark: data.image_dark || "",
      illustration: data.illustration || "",
    };
  }

  return { h1a: "", h1b: "", p: "", imageLight: "", imageDark: "", illustration: "" };
}

export async function loadHeroIllustration() {
  const content = await loadHeroContent();
  return content.illustration;
}

export async function loadHeroImages() {
  const content = await loadHeroContent();
  return {
    imageLight: content.imageLight,
    imageDark: content.imageDark,
  };
}

export async function saveHeroContent(content) {
  if (!isSupabaseEnabled || !supabase) return;

  await supabase.from("hero").upsert({
    id: "main",
    h1a: content.h1a || "",
    h1b: content.h1b || "",
    p: content.p || "",
    image_light: content.imageLight || "",
    image_dark: content.imageDark || "",
    illustration: content.illustration || "",
    updated_at: Date.now(),
  });
}

export async function saveHeroIllustration(url) {
  const currentContent = await loadHeroContent();
  await saveHeroContent({
    ...currentContent,
    illustration: url,
  });
}

export async function saveHeroImages({ imageLight, imageDark }) {
  const currentContent = await loadHeroContent();
  await saveHeroContent({
    ...currentContent,
    imageLight: imageLight ?? currentContent.imageLight,
    imageDark: imageDark ?? currentContent.imageDark,
  });
}

/* -------------------- Session -------------------- */
export async function loadSession() {
  if (!isClient) return null;
  // Assumes a 'sessions' table exists in db.js.
  // We typically assume only one active session for simplicity, or manage multiple.
  // Here we'll just try to get the first one.
  const sessions = await db.sessions.toArray();
  return sessions.length > 0 ? sessions[0] : null;
}

export async function saveSession(session) {
  if (!isClient) return;
  await db.sessions.clear();
  if (session) await db.sessions.add(session);
}

/* -------------------- Users -------------------- */
// Fixed: Adding the missing loadUsers function
export async function loadUsers() {
  if (!isClient) return [];
  // Assumes a 'users' table exists in db.js.
  return db.users.toArray();
}

export async function saveUsers(users) {
  if (!isClient) return;
  await db.users.clear();
  if (users.length > 0) await db.users.bulkAdd(users);
}