import Hero from "../components/Hero";
import ProductsSection from "../components/ProductsSection";
import Footer from "../components/Footer";

export default function HomePage({ lang, theme, searchQuery }) {
  return (
    <>
      <Hero lang={lang} theme={theme} />
      <ProductsSection lang={lang} theme={theme} searchQuery={searchQuery} />
      <Footer theme={theme} />
    </>
  );
}

