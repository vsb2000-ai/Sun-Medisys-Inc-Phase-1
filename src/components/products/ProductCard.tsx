import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import SeriesBadge from "./SeriesBadge";
import type { Product } from "@/data/products";

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  return (
    <div className="group bg-card rounded-2xl border border-border shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden flex flex-col">
      {/* Image */}
      <div className="relative rounded-t-2xl overflow-hidden bg-muted aspect-[4/3]">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transform transition-transform duration-500 ease-out group-hover:scale-105"
        />
        {/* Series Badge overlay */}
        <div className="absolute top-3 left-3">
          <SeriesBadge seriesId={product.seriesId} />
        </div>
      </div>

      {/* Info */}
      <div className="p-5 flex flex-col flex-1">
        <h3 className="text-lg font-bold mb-1 text-heading">{product.name}</h3>
        <p className="text-muted-foreground text-sm mb-3 leading-relaxed line-clamp-2">
          {product.description}
        </p>

        {/* USPs */}
        <div className="flex flex-wrap gap-2 mb-4">
          {product.usps.map((usp) => (
            <span
              key={usp}
              className="inline-flex items-center rounded-md bg-accent px-2 py-1 text-xs font-medium text-accent-foreground"
            >
              {usp}
            </span>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-auto">
          <Button asChild size="sm" className="rounded-full w-full">
            <Link to="/contact#inquiry">
              Inquire Now
              <ArrowRight className="ml-1 h-3.5 w-3.5" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
