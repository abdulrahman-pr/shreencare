/* src/lib/supabase.js */
import { createClient } from "@supabase/supabase-js";

const isClient = typeof window !== "undefined";

// دالة مساعدة للحصول على المتغيرات بناءً على البيئة دون تسبب خطأ ReferenceError
function getEnvVar(name) {
  if (isClient) {
    // بيئة المتصفح (Vite)
    // نستخدم import.meta.env مباشرة ولا نذكر process
    if (name === 'VITE_SUPABASE_URL') return import.meta.env.VITE_SUPABASE_URL;
    if (name === 'VITE_SUPABASE_ANON_KEY') return import.meta.env.VITE_SUPABASE_ANON_KEY;
  } else {
    // بيئة السيرفر (Node.js / Next.js API / SSR)
    // هنا process معرف وآمن للاستخدام
    return process.env[name];
  }
  return null;
}

// 👇 ندعم Vite + Next + Vercel
const url = getEnvVar('VITE_SUPABASE_URL') || getEnvVar('NEXT_PUBLIC_SUPABASE_URL');
const anonKey = getEnvVar('VITE_SUPABASE_ANON_KEY') || getEnvVar('NEXT_PUBLIC_SUPABASE_ANON_KEY');

export const isSupabaseEnabled = Boolean(url && anonKey);

export const supabase = isSupabaseEnabled
  ? createClient(url, anonKey, {
      auth: {
        persistSession: isClient, // 👈 مهم جدًا
      },
    })
  : null;