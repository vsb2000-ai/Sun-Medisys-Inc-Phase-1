import ProductCard from "./ProductCard";
import { products } from "@/data/products";
import type { Product } from "@/data/products";

interface RelatedProductsProps {
  product: Product;
}

const RelatedProducts = ({ product }: RelatedProductsProps) => {
  const related = products
    .filter(
      (p) =>
        p.id !== product.id &&
        (p.seriesId === product.seriesId || p.categoryId === product.categoryId)
    )
    .slice(0, 4);

  if (related.length === 0) return null;

  return (
    <section className="container mx-auto px-4 py-16">
      <h2 className="text-2xl font-bold text-heading mb-8">Related Products</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {related.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
};

export default RelatedProducts;
