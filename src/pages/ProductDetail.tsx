import { useParams, Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductGallery from "@/components/products/ProductGallery";
import ProductInfo from "@/components/products/ProductInfo";
import TechSpecs from "@/components/products/TechSpecs";
import Accessories from "@/components/products/Accessories";
import RelatedProducts from "@/components/products/RelatedProducts";
import InquiryForm from "@/components/InquiryForm";
import { products, getCategoryById } from "@/data/products";
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

const ProductDetail = () => {
  const { productId } = useParams<{ productId: string }>();
  const product = products.find((p) => p.id === productId);

  if (!product) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="container mx-auto px-4 py-24 text-center">
          <h1 className="text-2xl font-bold mb-4">Product Not Found</h1>
          <Link to="/products" className="text-primary hover:underline">
            Back to Products
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  const category = getCategoryById(product.categoryId);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        {/* Breadcrumb */}
        <div className="container mx-auto px-4 pt-28 pb-4">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link to="/products">Products</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              {category && (
                <>
                  <BreadcrumbItem>
                    <BreadcrumbLink asChild>
                      <Link to={`/products?category=${category.id}`}>{category.name}</Link>
                    </BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator />
                </>
              )}
              <BreadcrumbItem>
                <BreadcrumbPage>{product.name}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>

        {/* Hero: Gallery + Info */}
        <section className="container mx-auto px-4 pb-16">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
            <ProductGallery product={product} />
            <ProductInfo product={product} />
          </div>
        </section>

        {/* Demo Video */}
        {product.demoVideoUrl && (
          <section className="container mx-auto px-4 pb-16">
            <h2 className="text-2xl font-bold text-heading mb-6">Product Demo</h2>
            <div className="aspect-video rounded-2xl overflow-hidden border border-border">
              <iframe
                src={product.demoVideoUrl}
                title={`${product.name} Demo`}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </section>
        )}

        {/* Tech Specs */}
        {product.techSpecs && product.techSpecs.length > 0 && (
          <TechSpecs specs={product.techSpecs} />
        )}

        {/* Accessories */}
        {product.accessories && product.accessories.length > 0 && (
          <Accessories accessories={product.accessories} />
        )}

        {/* Inquiry Form */}
        <InquiryForm />

        {/* Related Products */}
        <RelatedProducts product={product} />
      </main>
      <Footer />
    </div>
  );
};

export default ProductDetail;
