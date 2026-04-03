/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import {
  loadCart,
  loadCategories,
  loadProducts,
  loadReviews,
  loadHeroImages,
  loadHeroContent,
  loadHeroIllustration,
  saveCart,
  saveCategories,
  saveProducts,
  saveReviews,
  saveHeroImages,
  saveHeroContent,
  saveHeroIllustration,
} from "../lib/storage";

const StoreContext = createContext(null);

export function StoreProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [categories, setCategories] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [heroImages, setHeroImages] = useState({ light: "", dark: "" });
  const [heroContent, setHeroContent] = useState({ h1a: "", h1b: "", p: "" });
  const [heroIllustration, setHeroIllustration] = useState("");
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    let mounted = true;
    Promise.all([
      loadProducts(),
      loadCart(),
      loadCategories(),
      loadReviews(),
      loadHeroImages(),
      loadHeroContent(),
      loadHeroIllustration(),
    ]).then(
      ([loadedProducts, loadedCart, loadedCategories, loadedReviews, loadedHeroImages, loadedHeroContent, loadedHeroIllustration]) => {
        if (!mounted) return;
        setProducts(Array.isArray(loadedProducts) ? loadedProducts : []);
        setCart(Array.isArray(loadedCart) ? loadedCart : []);
        setCategories(Array.isArray(loadedCategories) ? loadedCategories : []);
        setReviews(Array.isArray(loadedReviews) ? loadedReviews : []);
        setHeroImages(
          loadedHeroImages && typeof loadedHeroImages === "object"
            ? {
                light: String(loadedHeroImages.light || ""),
                dark: String(loadedHeroImages.dark || ""),
              }
            : { light: "", dark: "" }
        );
        setHeroContent(
          loadedHeroContent && typeof loadedHeroContent === "object"
            ? {
                h1a: String(loadedHeroContent.h1a || ""),
                h1b: String(loadedHeroContent.h1b || ""),
                p: String(loadedHeroContent.p || ""),
              }
            : { h1a: "", h1b: "", p: "" }
        );
        setHeroIllustration(String(loadedHeroIllustration || ""));
        setHydrated(true);
      }
    );
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    void saveProducts(products);
  }, [products, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    void saveCart(cart);
  }, [cart, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    void saveCategories(categories);
  }, [categories, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    void saveReviews(reviews);
  }, [reviews, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    void saveHeroImages(heroImages);
  }, [heroImages, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    void saveHeroContent(heroContent);
  }, [heroContent, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    void saveHeroIllustration(heroIllustration);
  }, [heroIllustration, hydrated]);

  const api = useMemo(() => {
    function addToCart(productId) {
      setCart((prev) => {
        const existing = prev.find((i) => i.productId === productId);
        if (existing) {
          return prev.map((i) =>
            i.productId === productId ? { ...i, qty: i.qty + 1 } : i
          );
        }
        return [...prev, { productId, qty: 1 }];
      });
    }

    function removeFromCart(productId) {
      setCart((prev) => prev.filter((i) => i.productId !== productId));
    }

    function setCartQty(productId, qty) {
      const safeQty = Math.max(1, Number(qty || 1));
      setCart((prev) =>
        prev.map((i) => (i.productId === productId ? { ...i, qty: safeQty } : i))
      );
    }

    function clearCart() {
      setCart([]);
    }

    function upsertProduct(input) {
      const now = Date.now();
      const id = input.id || crypto.randomUUID();
      setProducts((prev) => {
        const exists = prev.some((p) => p.id === id);
        const next = {
          id,
          name: input.name?.trim() || "Untitled",
          description: input.description?.trim() || "",
          descriptionAr: input.descriptionAr?.trim() || "",
          images: Array.isArray(input.images) ? input.images.filter(Boolean) : [],
          price: Number(input.price || 0),
          currency: input.currency || "EGP",
          category: input.category || "skin-care",
          brand: input.brand?.trim() || "SHREENcare",
          isTrending: Boolean(input.isTrending),
          isNewArrival: Boolean(input.isNewArrival),
          inStock: input.inStock !== false,
          discountPercent: Math.max(0, Math.min(100, Number(input.discountPercent || 0))),
          createdAt: exists ? input.createdAt || now : now,
          updatedAt: now,
        };
        if (exists) return prev.map((p) => (p.id === id ? { ...p, ...next } : p));
        return [next, ...prev];
      });
      return id;
    }

    function deleteProduct(id) {
      setProducts((prev) => prev.filter((p) => p.id !== id));
      setCart((prev) => prev.filter((i) => i.productId !== id));
      setReviews((prev) => prev.filter((r) => r.productId !== id));
    }

    function upsertCategory(input) {
      const id = input.id || crypto.randomUUID();
      setCategories((prev) => {
        const exists = prev.some((c) => c.id === id);
        const next = {
          id,
          name: input.name?.trim() || "Category",
          image: input.image || "",
        };
        if (exists) return prev.map((c) => (c.id === id ? { ...c, ...next } : c));
        return [...prev, next];
      });
      return id;
    }

    function deleteCategory(id) {
      setCategories((prev) => prev.filter((c) => c.id !== id));
      setProducts((prev) =>
        prev.map((p) => (p.category === id ? { ...p, category: "skin-care" } : p))
      );
    }

    function addReview(input) {
      const review = {
        id: crypto.randomUUID(),
        productId: input.productId,
        rating: Math.max(1, Math.min(5, Number(input.rating || 5))),
        comment: String(input.comment || "").trim(),
        accountName: String(input.accountName || "Anonymous"),
        avatar: input.avatar || "",
        createdAt: Date.now(),
      };
      setReviews((prev) => [review, ...prev]);
      return review.id;
    }

    function upsertHeroImages(input) {
      setHeroImages((prev) => ({
        light: typeof input.light === "undefined" ? prev.light : String(input.light || ""),
        dark: typeof input.dark === "undefined" ? prev.dark : String(input.dark || ""),
      }));
    }

    function upsertHeroContent(input) {
      setHeroContent((prev) => ({
        h1a: typeof input.h1a === "undefined" ? prev.h1a : String(input.h1a || ""),
        h1b: typeof input.h1b === "undefined" ? prev.h1b : String(input.h1b || ""),
        p: typeof input.p === "undefined" ? prev.p : String(input.p || ""),
      }));
    }

    function upsertHeroIllustration(imageUrl) {
      setHeroIllustration(String(imageUrl || ""));
    }

    return {
      products,
      cart,
      categories,
      reviews,
      heroImages,
      heroContent,
      heroIllustration,
      addToCart,
      removeFromCart,
      setCartQty,
      clearCart,
      upsertProduct,
      deleteProduct,
      upsertCategory,
      deleteCategory,
      addReview,
      upsertHeroImages,
      upsertHeroContent,
      upsertHeroIllustration,
    };
  }, [products, cart, categories, reviews]);

  return <StoreContext.Provider value={api}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const value = useContext(StoreContext);
  if (!value) throw new Error("useStore must be used within StoreProvider");
  return value;
}

