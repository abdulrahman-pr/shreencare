// EmailJS Setup Instructions:
// 1. Go to https://www.emailjs.com/ and create an account
// 2. Create an email service (Gmail, Outlook, etc.)
// 3. Create an email template with these variables:
//    - {{to_email}} (recipient email)
//    - {{from_name}} (customer name)
//    - {{from_email}} (customer email)
//    - {{customer_name}}
//    - {{customer_email}}
//    - {{customer_phone}}
//    - {{customer_address}}
//    - {{customer_city}}
//    - {{customer_notes}}
//    - {{order_items}}
//    - {{order_total}}
//    - {{order_date}}
// 4. Replace 'YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', and 'YOUR_PUBLIC_KEY' with your actual values

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../context/StoreContext";
import { useAuth } from "../context/AuthContext";
import { formatPrice, getDiscountedPrice } from "../lib/format";
import emailjs from '@emailjs/browser';
import { saveOrder } from '../lib/storage';

// Initialize EmailJS
const PUBLIC_KEY = 'YOUR_PUBLIC_KEY';
if (PUBLIC_KEY !== 'YOUR_PUBLIC_KEY') {
  emailjs.init(PUBLIC_KEY);
}

export default function CheckoutPage({ lang, theme }) {
  const { cart, products, clearCart } = useStore();
  const { currentUser, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: currentUser?.name || "",
    email: currentUser?.email || "",
    phone: "",
    address: "",
    city: "",
    notes: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Check authentication
  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/login?redirect=/checkout");
    }
  }, [isAuthenticated, navigate]);

  const items = cart
    .map((ci) => {
      const product = products.find((p) => p.id === ci.productId);
      if (!product) return null;
      return { ...ci, product };
    })
    .filter(Boolean);

  const total = items.reduce(
    (sum, i) =>
      sum + getDiscountedPrice(i.product.price, i.product.discountPercent) * i.qty,
    0
  );

  const t =
    lang === "ar"
      ? {
          title: "إتمام الطلب",
          personalInfo: "المعلومات الشخصية",
          contactInfo: "معلومات التواصل",
          deliveryInfo: "معلومات التوصيل",
          orderSummary: "ملخص الطلب",
          name: "الاسم الكامل",
          email: "البريد الإلكتروني",
          phone: "رقم الهاتف",
          address: "العنوان",
          city: "المدينة",
          notes: "ملاحظات إضافية",
          placeOrder: "تأكيد الطلب",
          backToCart: "العودة للسلة",
          required: "هذا الحقل مطلوب",
          invalidEmail: "بريد إلكتروني غير صحيح",
          invalidPhone: "رقم هاتف غير صحيح",
          orderSuccess: "تم إرسال طلبك بنجاح!",
          orderSuccessDesc: "سنتواصل معك قريباً لتأكيد الطلب",
          qty: "الكمية",
          price: "السعر",
          subtotal: "المجموع الفرعي",
          total: "الإجمالي",
        }
      : {
          title: "Checkout",
          personalInfo: "Personal Information",
          contactInfo: "Contact Information",
          deliveryInfo: "Delivery Information",
          orderSummary: "Order Summary",
          name: "Full Name",
          email: "Email Address",
          phone: "Phone Number",
          address: "Address",
          city: "City",
          notes: "Additional Notes",
          placeOrder: "Place Order",
          backToCart: "Back to Cart",
          required: "This field is required",
          invalidEmail: "Invalid email address",
          invalidPhone: "Invalid phone number",
          orderSuccess: "Order placed successfully!",
          orderSuccessDesc: "We'll contact you soon to confirm your order",
          qty: "Qty",
          price: "Price",
          subtotal: "Subtotal",
          total: "Total",
        };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = t.required;
    if (!formData.email.trim()) {
      newErrors.email = t.required;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = t.invalidEmail;
    }
    if (!formData.phone.trim()) {
      newErrors.phone = t.required;
    } else if (!/^(\+20|0)?1[0-2,5]\d{8}$/.test(formData.phone.replace(/\s/g, ""))) {
      newErrors.phone = t.invalidPhone;
    }
    if (!formData.address.trim()) newErrors.address = t.required;
    if (!formData.city.trim()) newErrors.city = t.required;

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      // Prepare order data for email
      const orderItemsText = items.map(item =>
        `${item.product.name} - ${t.qty}: ${item.qty} - ${formatPrice(
          getDiscountedPrice(item.product.price, item.product.discountPercent) * item.qty,
          item.product.currency,
          "en"
        )}`
      ).join('\n');

      const emailData = {
        to_email: 'shreencare@gmail.com',
        from_name: formData.name,
        from_email: formData.email,
        customer_name: formData.name,
        customer_email: formData.email,
        customer_phone: formData.phone,
        customer_address: formData.address,
        customer_city: formData.city,
        customer_notes: formData.notes || 'No additional notes',
        order_items: orderItemsText,
        order_total: formatPrice(total, "EGP", "en"),
        order_date: new Date().toLocaleString(),
      };

      // Send email using EmailJS
      const serviceId = 'YOUR_SERVICE_ID';
      const templateId = 'YOUR_TEMPLATE_ID';
      const publicKey = 'YOUR_PUBLIC_KEY';

      if (serviceId === 'YOUR_SERVICE_ID' || templateId === 'YOUR_TEMPLATE_ID' || publicKey === 'YOUR_PUBLIC_KEY') {
        console.warn('EmailJS not configured. Saving order locally:', emailData);

        // Save order locally
        const localOrder = {
          id: crypto.randomUUID(),
          customer: formData,
          items: items.map(item => ({
            productId: item.productId,
            productName: item.product.name,
            quantity: item.qty,
            price: getDiscountedPrice(item.product.price, item.product.discountPercent),
            total: getDiscountedPrice(item.product.price, item.product.discountPercent) * item.qty
          })),
          total: total,
          currency: "EGP",
          status: "pending",
          notes: "Order saved locally - EmailJS not configured"
        };

        const savedOrder = saveOrder(localOrder);
        if (savedOrder) {
          console.log('Order saved locally with ID:', savedOrder.id);
        }

        alert(lang === "ar"
          ? "تم حفظ الطلب محلياً. يمكنك مراجعة الطلبات في لوحة التحكم."
          : "Order saved locally. You can review orders in the admin panel."
        );
      } else {
        await emailjs.send(serviceId, templateId, emailData, publicKey);
      }

      // Clear cart and show success
      clearCart();
      alert(`${t.orderSuccess}\n${t.orderSuccessDesc}`);

      navigate("/");
    } catch (error) {
      console.error('Email sending failed:', error);
      console.error('Error details:', {
        message: error.message,
        text: error.text,
        status: error.status
      });

      const errorMessage = lang === "ar"
        ? `حدث خطأ في إرسال الطلب: ${error.message || 'خطأ غير معروف'}`
        : `Failed to send order: ${error.message || 'Unknown error'}`;

      alert(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (items.length === 0) {
    navigate("/cart");
    return null;
  }

  return (
    <main className="pt-28 px-4 sm:px-6 lg:px-8 pb-12">
      <div className="max-w-6xl mx-auto">
        <h1 className={`text-3xl font-semibold mb-8 ${theme === "dark" ? "text-white" : "text-slate-900"}`}>
          {t.title}
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Order Form */}
          <div className="space-y-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Personal Information */}
              <div className={`rounded-2xl border p-6 ${theme === "dark" ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"}`}>
                <h2 className={`text-xl font-semibold mb-4 ${theme === "dark" ? "text-white" : "text-slate-900"}`}>
                  {t.personalInfo}
                </h2>

                <div className="space-y-4">
                  <div>
                    <label className={`block text-sm font-medium mb-2 ${theme === "dark" ? "text-slate-300" : "text-slate-700"}`}>
                      {t.name} *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className={`w-full rounded-xl border px-4 py-3 ${
                        theme === "dark" ? "border-slate-700 bg-slate-950 text-white" : "border-slate-200"
                      } ${errors.name ? "border-red-500" : ""}`}
                      placeholder={t.name}
                    />
                    {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                  </div>

                  <div>
                    <label className={`block text-sm font-medium mb-2 ${theme === "dark" ? "text-slate-300" : "text-slate-700"}`}>
                      {t.email} *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className={`w-full rounded-xl border px-4 py-3 ${
                        theme === "dark" ? "border-slate-700 bg-slate-950 text-white" : "border-slate-200"
                      } ${errors.email ? "border-red-500" : ""}`}
                      placeholder={t.email}
                    />
                    {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                  </div>

                  <div>
                    <label className={`block text-sm font-medium mb-2 ${theme === "dark" ? "text-slate-300" : "text-slate-700"}`}>
                      {t.phone} *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className={`w-full rounded-xl border px-4 py-3 ${
                        theme === "dark" ? "border-slate-700 bg-slate-950 text-white" : "border-slate-200"
                      } ${errors.phone ? "border-red-500" : ""}`}
                      placeholder="01xxxxxxxxx"
                    />
                    {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
                  </div>
                </div>
              </div>

              {/* Delivery Information */}
              <div className={`rounded-2xl border p-6 ${theme === "dark" ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"}`}>
                <h2 className={`text-xl font-semibold mb-4 ${theme === "dark" ? "text-white" : "text-slate-900"}`}>
                  {t.deliveryInfo}
                </h2>

                <div className="space-y-4">
                  <div>
                    <label className={`block text-sm font-medium mb-2 ${theme === "dark" ? "text-slate-300" : "text-slate-700"}`}>
                      {t.address} *
                    </label>
                    <textarea
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      rows={3}
                      className={`w-full rounded-xl border px-4 py-3 ${
                        theme === "dark" ? "border-slate-700 bg-slate-950 text-white" : "border-slate-200"
                      } ${errors.address ? "border-red-500" : ""}`}
                      placeholder={t.address}
                    />
                    {errors.address && <p className="text-red-500 text-sm mt-1">{errors.address}</p>}
                  </div>

                  <div>
                    <label className={`block text-sm font-medium mb-2 ${theme === "dark" ? "text-slate-300" : "text-slate-700"}`}>
                      {t.city} *
                    </label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      className={`w-full rounded-xl border px-4 py-3 ${
                        theme === "dark" ? "border-slate-700 bg-slate-950 text-white" : "border-slate-200"
                      } ${errors.city ? "border-red-500" : ""}`}
                      placeholder={t.city}
                    />
                    {errors.city && <p className="text-red-500 text-sm mt-1">{errors.city}</p>}
                  </div>

                  <div>
                    <label className={`block text-sm font-medium mb-2 ${theme === "dark" ? "text-slate-300" : "text-slate-700"}`}>
                      {t.notes}
                    </label>
                    <textarea
                      name="notes"
                      value={formData.notes}
                      onChange={handleInputChange}
                      rows={2}
                      className={`w-full rounded-xl border px-4 py-3 ${
                        theme === "dark" ? "border-slate-700 bg-slate-950 text-white" : "border-slate-200"
                      }`}
                      placeholder={t.notes}
                    />
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() => navigate("/cart")}
                  className={`flex-1 rounded-xl px-6 py-3 border font-semibold ${
                    theme === "dark" ? "border-slate-700 text-slate-300 hover:bg-slate-800" : "border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  {t.backToCart}
                </button>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 rounded-xl px-6 py-3 bg-pink-600 text-white font-semibold hover:bg-pink-500 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? "..." : t.placeOrder}
                </button>
              </div>
            </form>
          </div>

          {/* Order Summary */}
          <div className={`rounded-2xl border p-6 h-fit ${theme === "dark" ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"}`}>
            <h2 className={`text-xl font-semibold mb-4 ${theme === "dark" ? "text-white" : "text-slate-900"}`}>
              {t.orderSummary}
            </h2>

            <div className="space-y-4">
              {items.map((item) => (
                <div key={item.productId} className="flex items-center gap-4">
                  <img
                    src={item.product.images?.[0] || "https://via.placeholder.com/60x60"}
                    alt={item.product.name}
                    className="w-16 h-16 rounded-lg object-cover"
                  />
                  <div className="flex-1">
                    <h3 className={`font-medium ${theme === "dark" ? "text-white" : "text-slate-900"}`}>
                      {item.product.name}
                    </h3>
                    <p className={`text-sm ${theme === "dark" ? "text-slate-400" : "text-slate-600"}`}>
                      {t.qty}: {item.qty}
                    </p>
                  </div>
                  <div className={`font-semibold ${theme === "dark" ? "text-white" : "text-slate-900"}`}>
                    {formatPrice(
                      getDiscountedPrice(item.product.price, item.product.discountPercent) * item.qty,
                      item.product.currency,
                      lang
                    )}
                  </div>
                </div>
              ))}

              <div className={`border-t pt-4 ${theme === "dark" ? "border-slate-700" : "border-slate-200"}`}>
                <div className="flex justify-between items-center">
                  <span className={`font-semibold ${theme === "dark" ? "text-white" : "text-slate-900"}`}>
                    {t.total}
                  </span>
                  <span className={`text-xl font-bold ${theme === "dark" ? "text-white" : "text-slate-900"}`}>
                    {formatPrice(total, "EGP", lang)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}