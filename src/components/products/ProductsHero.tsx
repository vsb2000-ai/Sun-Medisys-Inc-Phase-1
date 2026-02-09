import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { categories } from "@/data/products";

const ProductsHero = () => {
  const featured = categories.find((c) => c.featured);
  const others = categories.filter((c) => !c.featured).slice(0, 5);

  return (
    <section className="bg-muted pt-8 pb-0">
      <div className="container mx-auto px-4">
        {/* Main hero + side cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Main Hero Card */}
          {featured && (
            <div className="lg:col-span-2 relative rounded-2xl overflow-hidden bg-accent min-h-[340px] flex flex-col justify-end p-8 group">
              <div className="absolute inset-0 bg-gradient-to-t from-heading/70 via-heading/30 to-transparent z-10" />
              <img
                src={featured.image}
                alt={featured.name}
                className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="relative z-20">
                <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
                  {featured.name}
                </h1>
                <p className="text-white/80 text-sm mb-4 max-w-md">
                  {featured.description}
                </p>
                <Link
                  to={`/products?category=${featured.id}`}
                  className="inline-flex items-center text-white font-medium text-sm hover:gap-3 gap-2 transition-all"
                >
                  View Collection <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          )}

          {/* Side cards - 2 stacked */}
          <div className="grid grid-rows-2 gap-4">
            {others.slice(0, 2).map((cat) => (
              <Link
                key={cat.id}
                to={`/products?category=${cat.id}`}
                className="relative rounded-2xl overflow-hidden bg-accent min-h-[162px] flex flex-col justify-end p-6 group"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-heading/60 via-heading/20 to-transparent z-10" />
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform duration-700"
                />
                <div className="relative z-20">
                  <h3 className="text-lg font-semibold text-white mb-1">{cat.name}</h3>
                  <span className="inline-flex items-center text-white/80 text-xs font-medium gap-1 group-hover:gap-2 transition-all">
                    View Collection <ArrowRight className="h-3 w-3" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Bottom row - remaining categories */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
          {others.slice(2, 5).map((cat) => (
            <Link
              key={cat.id}
              to={`/products?category=${cat.id}`}
              className="relative rounded-2xl overflow-hidden bg-accent min-h-[160px] flex flex-col justify-end p-6 group"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-heading/60 via-heading/20 to-transparent z-10" />
              <img
                src={cat.image}
                alt={cat.name}
                className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="relative z-20">
                <h3 className="text-lg font-semibold text-white mb-1">{cat.name}</h3>
                <span className="inline-flex items-center text-white/80 text-xs font-medium gap-1 group-hover:gap-2 transition-all">
                  View Collection <ArrowRight className="h-3 w-3" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductsHero;
