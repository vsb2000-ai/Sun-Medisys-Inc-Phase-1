import { useParams, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TrustBar from "@/components/products/TrustBar";
import ProductCard from "@/components/products/ProductCard";
import {
  useSeries,
  useProductsBySeries,
  useCategories,
  getSeriesFromList,
  getCategoriesFromProducts,
} from "@/hooks/useProducts";

const SeriesDetail = () => {
  const { seriesId } = useParams<{ seriesId: string }>();
  const { data: seriesList = [], isLoading: seriesLoading } = useSeries();
  const { data: seriesProducts = [], isLoading: productsLoading } = useProductsBySeries(seriesId);
  const { data: allCategories = [] } = useCategories();

  const seriesData = seriesId ? getSeriesFromList(seriesList, seriesId) : null;
  const loading = seriesLoading || productsLoading;

  if (!loading && !seriesData) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-24 text-center">
          <h1 className="text-2xl font-bold text-heading mb-4">Series Not Found</h1>
          <Link to="/products" className="text-primary hover:underline">
            ← Back to Products
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const seriesCategories = getCategoriesFromProducts(seriesProducts, allCategories);

  // Group products by category
  const productsByCategory = seriesCategories.map((cat) => ({
    category: cat,
    products: seriesProducts.filter((p) => p.category_id === cat.id),
  }));

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        {/* Series Header */}
        <section className="bg-muted py-12 md:py-16">
          <div className="container mx-auto px-4">
            <Link
              to="/products"
              className="inline-flex items-center text-muted-foreground hover:text-heading text-sm mb-6 gap-1 transition-colors"
            >
              <ArrowLeft className="h-4 w-4" /> Back to Products
            </Link>

            {seriesData && (
              <>
                <div className="flex items-start gap-4 flex-wrap">
                  <span
                    className={`inline-flex items-center rounded-full px-4 py-1.5 text-sm font-semibold ${seriesData.color}`}
                  >
                    {seriesData.name}
                  </span>
                </div>

                <p className="text-muted-foreground mt-3 max-w-2xl text-lg">
                  {seriesData.description}
                </p>

                <p className="text-sm text-muted-foreground mt-4">
                  <span className="font-medium text-heading">{seriesProducts.length} devices</span>
                  {" across "}
                  <span className="font-medium text-heading">{seriesCategories.length} categories</span>
                </p>
              </>
            )}
          </div>
        </section>

        <TrustBar />

        {/* Products grouped by category */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            {loading ? (
              <p className="text-center text-muted-foreground py-12">Loading...</p>
            ) : (
              productsByCategory.map(({ category, products: catProducts }) => (
                <div key={category.id} className="mb-16 last:mb-0">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h2 className="text-2xl font-bold text-heading">{category.name}</h2>
                      <p className="text-muted-foreground text-sm mt-1">{category.description}</p>
                    </div>
                    <Link
                      to={`/products?category=${category.id}`}
                      className="hidden sm:inline-flex items-center text-primary text-sm font-medium hover:underline gap-1"
                    >
                      View all {category.name}
                    </Link>
                  </div>

                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {catProducts.map((product) => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default SeriesDetail;
