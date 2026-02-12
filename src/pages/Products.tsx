import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductsHero from "@/components/products/ProductsHero";
import TrustBar from "@/components/products/TrustBar";
import CategoryBrowser from "@/components/products/CategoryBrowser";
import SeriesExplorer from "@/components/products/SeriesExplorer";
import InquiryForm from "@/components/InquiryForm";

const Products = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <ProductsHero />
        <TrustBar />
        <CategoryBrowser />
        <SeriesExplorer />
        <InquiryForm />
      </main>
      <Footer />
    </div>
  );
};

export default Products;
