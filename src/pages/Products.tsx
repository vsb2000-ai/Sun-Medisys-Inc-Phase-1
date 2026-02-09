import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductsHero from "@/components/products/ProductsHero";
import TrustBar from "@/components/products/TrustBar";
import CategoryBrowser from "@/components/products/CategoryBrowser";
import SeriesExplorer from "@/components/products/SeriesExplorer";

const Products = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <ProductsHero />
        <TrustBar />
        <CategoryBrowser />
        <SeriesExplorer />
      </main>
      <Footer />
    </div>
  );
};

export default Products;
