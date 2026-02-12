import { useState } from "react";
import type { Product } from "@/data/products";

interface ProductGalleryProps {
  product: Product;
}

const ProductGallery = ({ product }: ProductGalleryProps) => {
  const mainImage = product.images?.main || product.image;
  const gallery = product.images?.gallery || [];
  const allImages = [mainImage, ...gallery];

  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="flex flex-col gap-3 max-w-md mx-auto lg:mx-0">
      {/* Main Image */}
      <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-border bg-muted">
        <img
          src={allImages[activeIndex]}
          alt={product.name}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Thumbnails */}
      {allImages.length > 1 && (
        <div className="flex gap-2">
          {allImages.map((img, i) => (
            <button
              key={i}
              onClick={() => setActiveIndex(i)}
              className={`w-16 h-16 rounded-lg overflow-hidden border-2 transition-colors ${
                i === activeIndex
                  ? "border-primary"
                  : "border-border hover:border-primary/50"
              }`}
            >
              <img src={img} alt={`${product.name} ${i + 1}`} className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductGallery;
