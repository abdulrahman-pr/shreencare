import { createElement } from "react";
import { FaFacebookF, FaInstagram, FaTiktok, FaTwitter } from "react-icons/fa6";

const socials = [
  { id: "facebook", href: "https://facebook.com", icon: FaFacebookF },
  { id: "instagram", href: "https://instagram.com", icon: FaInstagram },
  { id: "twitter", href: "https://twitter.com", icon: FaTwitter },
  { id: "tiktok", href: "https://tiktok.com", icon: FaTiktok },
];

export default function Footer({ theme }) {
  return (
    <footer className={`mt-20 border-t ${
      theme === "dark"
        ? "border-slate-800 bg-gradient-to-b from-slate-950 to-slate-900"
        : "border-slate-200 bg-gradient-to-b from-white to-pink-50/50"
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          <div>
            <h3 className={`text-2xl font-semibold ${theme === "dark" ? "text-white" : "text-slate-900"}`}>SHREENcare</h3>
            <p className={`mt-2 ${theme === "dark" ? "text-slate-300" : "text-slate-600"}`}>
              Be beautiful.. be SHREEN
            </p>
          </div>

          <div>
            <h4 className={`text-sm font-semibold uppercase tracking-wide ${theme === "dark" ? "text-white" : "text-slate-900"}`}>
              Contact
            </h4>
            <p className={`${theme === "dark" ? "text-slate-300" : "text-slate-700"} mt-3`}>+201070674814</p>
            <p className={theme === "dark" ? "text-slate-300" : "text-slate-700"}>shreencare@gmail.com</p>
          </div>

          <div>
            <h4 className={`text-sm font-semibold uppercase tracking-wide ${theme === "dark" ? "text-white" : "text-slate-900"}`}>
              Follow us
            </h4>
            <div className="mt-3 flex items-center gap-3">
              {socials.map(({ id, href, icon }) => (
                <a
                  key={id}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className={`w-10 h-10 rounded-full border grid place-items-center transition-colors ${
                    theme === "dark"
                      ? "border-slate-700 bg-slate-900 text-slate-300 hover:text-pink-400 hover:border-pink-400"
                      : "border-slate-200 bg-white text-slate-700 hover:text-pink-600 hover:border-pink-200"
                  }`}
                >
                  {createElement(icon, { className: "w-4 h-4" })}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className={`mt-8 pt-6 border-t text-sm ${theme === "dark" ? "border-slate-800 text-slate-400" : "border-slate-200 text-slate-500"}`}>
          © 2026 SHREENcare. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
