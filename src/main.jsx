/* src/main.jsx */
import React, { useEffect } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";
import { StoreProvider } from "./context/StoreContext.jsx";
import { AuthProvider } from "./context/AuthContext.jsx";

// 👇 استيراد المكتبات اللازمة للهجرة 👇
import { db } from "./lib/db";
import {
  saveProducts,
  saveCategories,
  saveReviews,
  // isSupabaseEnabled, // ❌ احذف هذا السطر من هنا
} from "./lib/storage";

// 👇 استيراد isSupabaseEnabled من ملف supabase.js 👇
import { isSupabaseEnabled } from "./lib/supabase"; 

// 👇 مكون هجرة البيانات المؤقت 👇
function DataMigrationWrapper({ children }) {
  useEffect(() => {
    async function migrateLocalData() {
      // 1. تحقق مما إذا كان الاتصال بـ Supabase مفعلاً وناجحاً
      if (isSupabaseEnabled) {
        console.log("Supabase connection enabled. Starting data migration check...");

        try {
          // --- هجرة المنتجات ---
          const localProducts = await db.products.toArray();
          if (localProducts.length > 0) {
            console.log(`Found ${localProducts.length} local products. Migrating to Supabase...`);
            // ستقوم دالة saveProducts برفع المنتجات إلى Supabase لأن isSupabaseEnabled صحيح
            await saveProducts(localProducts); 
            console.log("Products migrated successfully.");
          }

          // --- هجرة الأقسام ---
          const localCategories = await db.categories.toArray();
          if (localCategories.length > 0) {
            console.log(`Found ${localCategories.length} local categories. Migrating to Supabase...`);
            await saveCategories(localCategories);
            console.log("Categories migrated successfully.");
          }

          // --- هجرة التقييمات ---
          const localReviews = await db.reviews.toArray();
          if (localReviews.length > 0) {
            console.log(`Found ${localReviews.length} local reviews. Migrating to Supabase...`);
            await saveReviews(localReviews);
            console.log("Reviews migrated successfully.");
          }

          console.log("Data migration check complete.");
          
          // اختيارياً: يمكنك مسح قاعدة البيانات المحلية بعد التأكد من نجاح الرفع
          // console.log("Clearing local Dexie database...");
          // await db.products.clear();
          // await db.categories.clear();
          // await db.reviews.clear();
          // console.log("Local database cleared.");

        } catch (error) {
          console.error("Error during data migration:", error);
        }
      } else {
        console.log("Supabase connection not enabled. Skipping migration.");
      }
    }

    // 👇 قم بتفعيل هذا السطر لمرة واحدة لرفع البيانات المحلية 👇
    // migrateLocalData(); // 👈 تذكر تفعيل هذا السطر ثم حذفه لاحقاً

  }, []);

  return children;
}

// 👇 الملف الأساسي مع إضافة DataMigrationWrapper 👇
createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <StoreProvider>
          {/* 👇 نغلف التطبيق بمكون الهجرة المؤقت 👇 */}
          <DataMigrationWrapper>
            <App />
          </DataMigrationWrapper>
        </StoreProvider>
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);