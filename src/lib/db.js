/* src/lib/db.js */
import Dexie from "dexie";

// اسم قاعدة البيانات الخاصة بك
export const db = new Dexie("shreencare-db");

// 👇 زد رقم النسخة هنا من 1 إلى 2 لفرض تحديث المخطط 👇
db.version(2).stores({
  // تأكد من أن أسماء الجداول والحقول صحيحة ومطابقة للكود السابق
  products: "id, name, category, brand, updatedAt",
  cart: "productId, qty",
  categories: "id, name",
  users: "id, email, role",
  
  // 👇 تم تغيير اسم الجدول من 'session' (بالمفرد) إلى 'sessions' (بالجمع) 👇
  sessions: "id, role",
  
  reviews: "id, productId, createdAt",
});