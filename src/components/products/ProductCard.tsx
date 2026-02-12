import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";
import SeriesBadge from "./SeriesBadge";
import type { Product } from "@/data/products";

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  return (
    <div className="group bg-card rounded-3xl border border-border shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col">
      {/* Image Container */}
      <div className="relative overflow-hidden bg-muted aspect-square">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transform transition-transform duration-500 ease-out group-hover:scale-105"
        />
        {/* Series Badge overlay */}
        <div className="absolute top-4 left-4">
          <SeriesBadge seriesId={product.seriesId} />
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1">
        {/* Title */}
        <h3 className="text-2xl font-bold mb-3 text-heading">{product.name}</h3>

        {/* Description */}
        <p className="text-muted-foreground text-sm mb-5 leading-relaxed">
          {product.description}
        </p>

        {/* USPs with Checkmarks */}
        <div className="space-y-3 mb-6 flex-1">
          {product.usps.map((usp) => (
            <div key={usp} className="flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
              <span className="text-foreground text-sm">{usp}</span>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <Link
          to="/contact#inquiry"
          className="inline-flex items-center justify-center w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-3 px-4 rounded-full transition-colors duration-300 gap-2"
        >
          Contact Sales
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
};

export default ProductCard;
