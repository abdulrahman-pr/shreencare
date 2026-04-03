import { useEffect, useMemo, useState } from "react";
import { useStore } from "../context/StoreContext";
import { useAuth } from "../context/AuthContext";

function filesToDataUrls(files) {
  return Promise.all(
    Array.from(files).map(
      (file) =>
        new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(String(reader.result));
          reader.onerror = reject;
          reader.readAsDataURL(file);
        })
    )
  );
}

function slugify(value) {
  return String(value || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export default function AdminPage({ lang }) {
  const { isAdmin } = useAuth();
  const {
    products,
    categories,
    heroImages,
    heroContent,
    heroIllustration,
    upsertHeroImages,
    upsertHeroContent,
    upsertHeroIllustration,
    upsertProduct,
    deleteProduct,
    upsertCategory,
    deleteCategory,
  } = useStore();
  const [selectedId, setSelectedId] = useState(products[0]?.id || null);
  const [heroLight, setHeroLight] = useState(heroImages?.light || "");
  const [heroDark, setHeroDark] = useState(heroImages?.dark || "");
  const [heroH1a, setHeroH1a] = useState(heroContent?.h1a || "");
  const [heroH1b, setHeroH1b] = useState(heroContent?.h1b || "");
  const [heroP, setHeroP] = useState(heroContent?.p || "");
  const [heroIllImg, setHeroIllImg] = useState(heroIllustration || "");
  const [selectedCategoryId, setSelectedCategoryId] = useState(
    categories[0]?.id || "skin-care"
  );

  const selected = useMemo(() => {
    return products.find((p) => p.id === selectedId) || null;
  }, [products, selectedId]);

  const t =
    lang === "ar"
      ? {
          title: "لوحة الأدمن",
          subtitle: "ضيفي منتجات وحدثي الاسم والوصف والصور والسعر.",
          products: "المنتجات",
          newProduct: "منتج جديد",
          details: "تفاصيل المنتج",
          category: "الفئة",
          brand: "البراند",
          trending: "Trending",
          newArrival: "New Arrival",
          inStock: "متوفر في المخزن",
          discount: "نسبة الخصم %",
          name: "اسم المنتج",
          desc: "الوصف",
          descAr: "الوصف بالعربي",
          images: "صور المنتج",
          pickImages: "اختار الصور من الجهاز",
          noImages: "مفيش صور مضافة للمنتج.",
          removeImage: "حذف الصورة",
          price: "السعر (EGP)",
          save: "حفظ",
          del: "حذف",
          confirmDel: "متأكدة إنك عايزة تمسحي المنتج؟",
          categoriesTitle: "إدارة الكاتيجوري",
          categoryName: "اسم الكاتيجوري",
          categoryImage: "صورة الكاتيجوري",
          saveCategory: "حفظ الكاتيجوري",
          deleteCategory: "حذف الكاتيجوري",
          heroSection: "قسم الهيرو",
          heroHeader1: "عنوان الهيرو 1",
          heroHeader2: "عنوان الهيرو 2",
          heroParagraph: "فقرة الهيرو",
          heroLightImage: "صورة العنوان (فاتح)",
          heroDarkImage: "صورة العنوان (داكن)",
          heroIllustration: "رسومات الهيرو",
          pickHeroIllustration: "اختر صورة الرسومات",
          noHeroImage: "لم يتم إضافة صورة بعد",
          saveHeroImages: "حفظ صور الهيرو",
          saveHeroContent: "حفظ محتوى الهيرو",
          saveHeroIllustration: "حفظ رسومات الهيرو",
          deleteHeroIllustration: "حذف الرسومات",
        }
      : {
          title: "Admin",
          subtitle: "Add products and edit name, description, images, and price.",
          products: "Products",
          newProduct: "New product",
          details: "Product details",
          category: "Category",
          brand: "Brand",
          trending: "Trending",
          newArrival: "New Arrival",
          inStock: "In stock",
          discount: "Discount %",
          name: "Product name",
          desc: "Description",
          descAr: "Arabic description",
          images: "Product images",
          pickImages: "Choose images from your PC",
          noImages: "No images added yet.",
          removeImage: "Remove image",
          price: "Price (EGP)",
          save: "Save",
          del: "Delete",
          confirmDel: "Are you sure you want to delete this product?",
          categoriesTitle: "Manage categories",
          categoryName: "Category name",
          categoryImage: "Category image",
          saveCategory: "Save category",
          deleteCategory: "Delete category",
          heroSection: "Hero section",
          heroHeader1: "Hero heading 1",
          heroHeader2: "Hero heading 2",
          heroParagraph: "Hero paragraph",
          heroLightImage: "Hero image (light)",
          heroDarkImage: "Hero image (dark)",
          heroIllustration: "Hero illustration",
          pickHeroIllustration: "Choose illustration image",
          noHeroImage: "No hero image set",
          saveHeroImages: "Save hero images",
          saveHeroContent: "Save hero content",
          saveHeroIllustration: "Save hero illustration",
          deleteHeroIllustration: "Delete illustration",
          notAllowed: "Only admin can access this page.",
        };

  const [form, setForm] = useState(() => ({
    id: selected?.id || "",
    name: selected?.name || "",
    description: selected?.description || "",
    descriptionAr: selected?.descriptionAr || "",
    images: selected?.images || [],
    category: selected?.category || "skin-care",
    brand: selected?.brand || "",
    isTrending: Boolean(selected?.isTrending),
    isNewArrival: Boolean(selected?.isNewArrival),
    inStock: selected?.inStock !== false,
    discountPercent: selected?.discountPercent ?? 0,
    price: selected?.price ?? 0,
  }));
  const [categoryForm, setCategoryForm] = useState(() => ({
    id: selectedCategoryId,
    name: categories.find((c) => c.id === selectedCategoryId)?.name || "",
    image: categories.find((c) => c.id === selectedCategoryId)?.image || "",
  }));

  // keep form in sync when selection changes
  useEffect(() => {
    setHeroLight(heroImages?.light || "");
    setHeroDark(heroImages?.dark || "");
  }, [heroImages]);

  useEffect(() => {
    setHeroH1a(heroContent?.h1a || "");
    setHeroH1b(heroContent?.h1b || "");
    setHeroP(heroContent?.p || "");
  }, [heroContent]);

  useEffect(() => {
    setHeroIllImg(heroIllustration || "");
  }, [heroIllustration]);


  useEffect(() => {
    if (!selected) return;
    setForm({
      id: selected.id,
      name: selected.name,
      description: selected.description,
      descriptionAr: selected.descriptionAr || "",
      images: selected.images || [],
      category: selected.category || "skin-care",
      brand: selected.brand || "",
      isTrending: Boolean(selected.isTrending),
      isNewArrival: Boolean(selected.isNewArrival),
      inStock: selected.inStock !== false,
      discountPercent: selected.discountPercent ?? 0,
      price: selected.price ?? 0,
    });
  }, [selected]);

  useEffect(() => {
    const selectedCategory = categories.find((c) => c.id === selectedCategoryId);
    if (!selectedCategory) return;
    setCategoryForm({
      id: selectedCategory.id,
      name: selectedCategory.name,
      image: selectedCategory.image || "",
    });
  }, [categories, selectedCategoryId]);

  function onNew() {
    setSelectedId(null);
    setForm({
      id: "",
      name: lang === "ar" ? "منتج جديد" : "New product",
      description: "",
      descriptionAr: "",
      images: [],
      category: categories[0]?.id || "skin-care",
      brand: "",
      isTrending: false,
      isNewArrival: false,
      inStock: true,
      discountPercent: 0,
      price: 0,
    });
  }

  async function onPickImages(e) {
    const files = e.target.files;
    if (!files?.length) return;
    const dataUrls = await filesToDataUrls(files);
    setForm((s) => ({ ...s, images: [...s.images, ...dataUrls] }));
    e.target.value = "";
  }

  async function onPickCategoryImage(e) {
    const files = e.target.files;
    if (!files?.length) return;
    const [img] = await filesToDataUrls(files);
    setCategoryForm((s) => ({ ...s, image: img || "" }));
    e.target.value = "";
  }

  async function onPickHeroImage(mode, e) {
    const files = e.target.files;
    if (!files?.length) return;
    const [img] = await filesToDataUrls(files);
    if (mode === "light") {
      setHeroLight(img || "");
    } else {
      setHeroDark(img || "");
    }
    e.target.value = "";
  }

  async function onPickHeroIllustration(e) {
    const files = e.target.files;
    if (!files?.length) return;
    const [img] = await filesToDataUrls(files);
    setHeroIllImg(img || "");
    e.target.value = "";
  }

  function onSaveHeroImages(e) {
    e.preventDefault();
    upsertHeroImages({ light: heroLight, dark: heroDark });
    alert(lang === "ar" ? "تم حفظ الصور" : "Hero images saved");
  }

  function onSaveHeroIllustration(e) {
    e.preventDefault();
    upsertHeroIllustration(heroIllImg);
    alert(
      lang === "ar"
        ? "تم حفظ صورة الرسومات"
        : "Hero illustration saved"
    );
  }

  function removeImageAt(index) {
    setForm((s) => ({
      ...s,
      images: s.images.filter((_, i) => i !== index),
    }));
  }

  function onSave(e) {
    e.preventDefault();
    const id = upsertProduct({
      id: form.id || undefined,
      name: form.name,
      description: form.description,
      descriptionAr: form.descriptionAr,
      images: form.images,
      category: form.category,
      brand: form.brand,
      isTrending: form.isTrending,
      isNewArrival: form.isNewArrival,
      inStock: form.inStock,
      discountPercent: Number(form.discountPercent || 0),
      price: Number(form.price || 0),
      currency: "EGP",
      createdAt: selected?.createdAt,
    });
    setSelectedId(id);
  }

  function onSaveCategory(e) {
    e.preventDefault();
    const id = categoryForm.id || slugify(categoryForm.name) || crypto.randomUUID();
    const nextId = upsertCategory({
      id,
      name: categoryForm.name || "Category",
      image: categoryForm.image,
    });
    setSelectedCategoryId(nextId);
    if (!categories.find((c) => c.id === form.category)) {
      setForm((s) => ({ ...s, category: nextId }));
    }
  }

  function onDeleteCategory() {
    if (!selectedCategoryId) return;
    if (selectedCategoryId === "skin-care") return;
    const ok = window.confirm(
      lang === "ar"
        ? "متأكد/ة من حذف الكاتيجوري؟"
        : "Are you sure you want to delete this category?"
    );
    if (!ok) return;
    deleteCategory(selectedCategoryId);
    setSelectedCategoryId("skin-care");
  }

  function onDelete() {
    if (!selected) return;
    const ok = window.confirm(t.confirmDel);
    if (!ok) return;
    deleteProduct(selected.id);
    setSelectedId(null);
    onNew();
  }

  if (!isAdmin) {
    return (
      <main className="pt-24 sm:pt-28 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto rounded-2xl border border-slate-200 bg-white p-6 text-slate-700">
          {t.notAllowed}
        </div>
      </main>
    );
  }

  return (
    <main className="pt-24 sm:pt-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl sm:text-4xl font-semibold">{t.title}</h1>
        <p className="text-slate-600 mt-2">{t.subtitle}</p>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
          <aside className="rounded-2xl border border-slate-200 bg-white p-4 lg:col-span-1 h-fit">
            <div className="flex items-center justify-between gap-3">
              <div className="font-semibold text-slate-900">{t.products}</div>
              <button
                type="button"
                onClick={onNew}
                className="rounded-full px-3 py-1.5 text-sm font-semibold bg-slate-900 text-white hover:bg-slate-800"
              >
                {t.newProduct}
              </button>
            </div>

            <div className="mt-3 space-y-2 max-h-[420px] overflow-auto pr-1">
              {products.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setSelectedId(p.id)}
                  className={`w-full text-left rounded-xl px-3 py-2 border transition-colors ${
                    p.id === selectedId
                      ? "border-pink-200 bg-pink-50"
                      : "border-slate-200 bg-white hover:bg-slate-50"
                  }`}
                >
                  <div className="font-semibold text-slate-900 truncate">
                    {p.name}
                  </div>
                  <div className="text-xs text-slate-600 truncate">
                    {p.description}
                  </div>
                </button>
              ))}
            </div>
          </aside>

          <section className="rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-2">
            <div className="font-semibold text-slate-900">{t.details}</div>

            <div className="mt-4 mb-6 border border-dashed border-slate-200 rounded-xl p-4 bg-slate-50">
              <h2 className="font-semibold text-slate-900 mb-3">{t.heroSection}</h2>
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700">{t.heroHeader1}</label>
                  <input
                    value={heroH1a}
                    onChange={(e) => setHeroH1a(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 bg-white text-slate-900"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700">{t.heroHeader2}</label>
                  <input
                    value={heroH1b}
                    onChange={(e) => setHeroH1b(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 bg-white text-slate-900"
                  />
                </div>
                <div className="xl:col-span-2">
                  <label className="block text-sm font-medium text-slate-700">{t.heroParagraph}</label>
                  <textarea
                    value={heroP}
                    onChange={(e) => setHeroP(e.target.value)}
                    rows={3}
                    className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 bg-white text-slate-900"
                  />
                </div>
                <div className="xl:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700">{t.heroLightImage}</label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => onPickHeroImage("light", e)}
                      className="mt-2 block w-full rounded-xl border border-slate-200 bg-white px-3 py-2"
                    />
                    {heroLight ? (
                      <img src={heroLight} alt="Light hero preview" className="mt-2 w-full h-28 object-cover rounded-lg" />
                    ) : (
                      <div className="mt-2 text-xs text-slate-500">{t.noHeroImage}</div>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700">{t.heroDarkImage}</label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => onPickHeroImage("dark", e)}
                      className="mt-2 block w-full rounded-xl border border-slate-200 bg-white px-3 py-2"
                    />
                    {heroDark ? (
                      <img src={heroDark} alt="Dark hero preview" className="mt-2 w-full h-28 object-cover rounded-lg" />
                    ) : (
                      <div className="mt-2 text-xs text-slate-500">{t.noHeroImage}</div>
                    )}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={onSaveHeroImages}
                className="mt-4 mr-2 rounded-lg bg-pink-600 text-white px-4 py-2 hover:bg-pink-500"
              >
                {t.saveHeroImages}
              </button>
              <button
                type="button"
                onClick={() => {
                  upsertHeroContent({ h1a: heroH1a, h1b: heroH1b, p: heroP });
                  alert(lang === "ar" ? "تم حفظ المحتوى" : "Hero content saved");
                }}
                className="mt-4 rounded-lg bg-blue-600 text-white px-4 py-2 hover:bg-blue-500"
              >
                {t.saveHeroContent}
              </button>

              {/* Hero Illustration Section */}
              <div className="mt-6 border-t pt-4">
                <h3 className="text-lg font-semibold text-slate-900 mb-4">{t.heroIllustration}</h3>
                <div>
                  <label className="block text-sm font-medium text-slate-700">{t.pickHeroIllustration}</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={onPickHeroIllustration}
                    className="mt-2 block w-full rounded-xl border border-slate-200 bg-white px-3 py-2"
                  />
                </div>
                {heroIllImg ? (
                  <div className="mt-4">
                    <img src={heroIllImg} alt="Hero illustration preview" className="w-full max-w-xs h-40 object-cover rounded-lg" />
                    <button
                      type="button"
                      onClick={() => setHeroIllImg("")}
                      className="mt-2 rounded-lg bg-red-600 text-white px-3 py-1 text-sm hover:bg-red-500"
                    >
                      {t.deleteHeroIllustration}
                    </button>
                  </div>
                ) : (
                  <div className="mt-2 text-xs text-slate-500">{t.noHeroImage}</div>
                )}
                <button
                  type="button"
                  onClick={onSaveHeroIllustration}
                  className="mt-4 rounded-lg bg-green-600 text-white px-4 py-2 hover:bg-green-500"
                >
                  {t.saveHeroIllustration}
                </button>
              </div>
            </div>

            <form onSubmit={onSave} className="mt-4 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700">
                  {t.name}
                </label>
                <input
                  value={form.name}
                  onChange={(e) => setForm((s) => ({ ...s, name: e.target.value }))}
                  className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 bg-white text-slate-900"
                  placeholder={lang === "ar" ? "مثال: سيرم روز" : "e.g. Rose Serum"}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700">
                    {t.category}
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) =>
                      setForm((s) => ({ ...s, category: e.target.value }))
                    }
                    className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 bg-white text-slate-900"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700">
                    {t.brand}
                  </label>
                  <input
                    value={form.brand}
                    onChange={(e) =>
                      setForm((s) => ({ ...s, brand: e.target.value }))
                    }
                    className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 bg-white text-slate-900"
                    placeholder={lang === "ar" ? "مثال: SHREENcare" : "e.g. SHREENcare"}
                  />
                </div>
              </div>

              <div className="flex items-center gap-5 flex-wrap">
                <label className="inline-flex items-center gap-2 text-sm text-slate-700">
                  <input
                    type="checkbox"
                    checked={form.isTrending}
                    onChange={(e) =>
                      setForm((s) => ({ ...s, isTrending: e.target.checked }))
                    }
                  />
                  {t.trending}
                </label>
                <label className="inline-flex items-center gap-2 text-sm text-slate-700">
                  <input
                    type="checkbox"
                    checked={form.isNewArrival}
                    onChange={(e) =>
                      setForm((s) => ({ ...s, isNewArrival: e.target.checked }))
                    }
                  />
                  {t.newArrival}
                </label>
                <label className="inline-flex items-center gap-2 text-sm text-slate-700">
                  <input
                    type="checkbox"
                    checked={form.inStock}
                    onChange={(e) =>
                      setForm((s) => ({ ...s, inStock: e.target.checked }))
                    }
                  />
                  {t.inStock}
                </label>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700">
                  {t.desc}
                </label>
                <textarea
                  value={form.description}
                  onChange={(e) =>
                    setForm((s) => ({ ...s, description: e.target.value }))
                  }
                  rows={4}
                  className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 bg-white text-slate-900"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700">
                  {t.descAr}
                </label>
                <textarea
                  value={form.descriptionAr}
                  onChange={(e) =>
                    setForm((s) => ({ ...s, descriptionAr: e.target.value }))
                  }
                  rows={4}
                  className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 bg-white text-slate-900"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700">
                  {t.images}
                </label>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={onPickImages}
                  className="mt-2 block w-full rounded-xl border border-slate-200 px-4 py-3 bg-white text-slate-900 file:mr-3 file:rounded-lg file:border-0 file:bg-slate-900 file:px-3 file:py-2 file:text-white hover:file:bg-slate-800"
                />
                <div className="text-xs text-slate-500 mt-2">
                  {t.pickImages}
                </div>

                {form.images.length === 0 ? (
                  <div className="mt-3 rounded-lg border border-dashed border-slate-200 p-3 text-sm text-slate-500">
                    {t.noImages}
                  </div>
                ) : (
                  <div className="mt-3 grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {form.images.map((img, index) => (
                      <div
                        key={`${index}-${img.slice(0, 30)}`}
                        className="rounded-lg border border-slate-200 overflow-hidden bg-slate-50"
                      >
                        <img
                          src={img}
                          alt={`Product ${index + 1}`}
                          className="w-full h-24 object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => removeImageAt(index)}
                          className="w-full text-xs font-medium text-rose-700 bg-rose-50 hover:bg-rose-100 px-2 py-1.5"
                        >
                          {t.removeImage}
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700">
                  {t.price}
                </label>
                <input
                  type="number"
                  min={0}
                  value={form.price}
                  onChange={(e) => setForm((s) => ({ ...s, price: e.target.value }))}
                  className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 bg-white text-slate-900"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700">
                  {t.discount}
                </label>
                <input
                  type="number"
                  min={0}
                  max={100}
                  value={form.discountPercent}
                  onChange={(e) =>
                    setForm((s) => ({ ...s, discountPercent: e.target.value }))
                  }
                  className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 bg-white text-slate-900"
                />
              </div>

              <div className="flex items-center gap-3 flex-wrap">
                <button
                  type="submit"
                  className="rounded-xl px-5 py-3 text-sm font-semibold bg-pink-600 text-white hover:bg-pink-500 transition-colors"
                >
                  {t.save}
                </button>
                {selected && (
                  <button
                    type="button"
                    onClick={onDelete}
                    className="rounded-xl px-5 py-3 text-sm font-semibold border border-rose-200 text-rose-700 bg-rose-50 hover:bg-rose-100 transition-colors"
                  >
                    {t.del}
                  </button>
                )}
              </div>
            </form>
          </section>
        </div>

        <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-5">
          <h2 className="text-xl font-semibold text-slate-900">{t.categoriesTitle}</h2>

          <form onSubmit={onSaveCategory} className="mt-4 grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700">
                {t.categoryName}
              </label>
              <select
                value={selectedCategoryId}
                onChange={(e) => setSelectedCategoryId(e.target.value)}
                className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 bg-white text-slate-900"
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
              <input
                value={categoryForm.name}
                onChange={(e) =>
                  setCategoryForm((s) => ({ ...s, name: e.target.value }))
                }
                className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 bg-white text-slate-900"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700">
                {t.categoryImage}
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={onPickCategoryImage}
                className="mt-2 block w-full rounded-xl border border-slate-200 px-4 py-3 bg-white text-slate-900 file:mr-3 file:rounded-lg file:border-0 file:bg-slate-900 file:px-3 file:py-2 file:text-white hover:file:bg-slate-800"
              />
              <div className="mt-2 h-24 rounded-xl border border-slate-200 bg-white overflow-hidden">
                {categoryForm.image ? (
                  <img
                    src={categoryForm.image}
                    alt={categoryForm.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-white" />
                )}
              </div>
            </div>

            <div className="flex lg:flex-col items-start gap-3">
              <button
                type="submit"
                className="rounded-xl px-5 py-3 text-sm font-semibold bg-slate-900 text-white hover:bg-slate-800 transition-colors"
              >
                {t.saveCategory}
              </button>
              <button
                type="button"
                onClick={onDeleteCategory}
                className="rounded-xl px-5 py-3 text-sm font-semibold border border-rose-200 text-rose-700 bg-rose-50 hover:bg-rose-100 transition-colors"
              >
                {t.deleteCategory}
              </button>
            </div>
          </form>
        </section>
      </div>
    </main>
  );
}

