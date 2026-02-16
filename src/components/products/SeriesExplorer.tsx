import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useSeries, useProducts, useCategories, getCategoriesFromProducts } from "@/hooks/useProducts";

const SeriesExplorer = () => {
  const { data: seriesList = [] } = useSeries();
  const { data: allProducts = [] } = useProducts();
  const { data: allCategories = [] } = useCategories();

  return (
    <section className="py-16 md:py-24 bg-muted">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-heading mb-2">
            Explore by Series
          </h2>
          <p className="text-muted-foreground max-w-2xl">
            Each series is a product family that spans multiple therapy categories,
            sharing design philosophy and build quality.
          </p>
        </div>

        {/* Series Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {seriesList.map((s) => {
            const seriesProducts = allProducts.filter((p) => p.series_id === s.id);
            const seriesCategories = getCategoriesFromProducts(seriesProducts, allCategories);

            return (
              <Link
                key={s.id}
                to={`/products/series/${s.id}`}
                className="group bg-card rounded-2xl border border-border p-6 hover:shadow-lg transition-all duration-300 flex flex-col"
              >
                {/* Series badge */}
                <span
                  className={`inline-flex self-start items-center rounded-full px-3 py-1 text-xs font-semibold mb-4 ${s.color}`}
                >
                  {s.name}
                </span>

                <p className="text-muted-foreground text-sm mb-4 leading-relaxed flex-1">
                  {s.description}
                </p>

                {/* Metadata */}
                <div className="text-xs text-muted-foreground mb-4">
                  <span className="font-medium text-heading">{seriesProducts.length} devices</span>
                  {" · "}
                  {seriesCategories.map((c) => c.name).join(", ")}
                </div>

                {/* CTA */}
                <span className="inline-flex items-center text-primary font-medium text-sm gap-1 group-hover:gap-2 transition-all">
                  View All Devices <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SeriesExplorer;
