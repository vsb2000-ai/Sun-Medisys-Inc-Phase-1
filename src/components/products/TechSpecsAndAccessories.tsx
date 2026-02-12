import type { Product } from "@/data/products";

interface TechSpecsAndAccessoriesProps {
  product: Product;
}

const TechSpecsAndAccessories = ({ product }: TechSpecsAndAccessoriesProps) => {
  const techSpecs = product.techSpecs || [];
  const accessories = product.accessories || [];

  return (
    <section className="bg-muted py-16 md:py-24">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-heading mb-12">
          Technical Details & Configurations
        </h2>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Technical Specifications */}
          {techSpecs.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-6">
                <svg
                  className="w-5 h-5 text-primary"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                  />
                </svg>
                <h3 className="text-lg font-semibold text-heading">
                  Technical Specifications
                </h3>
              </div>

              <div className="space-y-3">
                {techSpecs.map((spec) => (
                  <div
                    key={spec.key}
                    className="flex justify-between items-baseline gap-4 py-2"
                  >
                    <span className="text-sm text-muted-foreground">{spec.key}</span>
                    <span className="text-sm font-semibold text-heading">
                      {spec.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Standard Accessories */}
          {accessories.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-6">
                <svg
                  className="w-5 h-5 text-primary"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M20 7l-8-4m0 0L4 7m16 0l-8 4m0 0l8 4m-8-4v10"
                  />
                </svg>
                <h3 className="text-lg font-semibold text-heading">
                  Standard Accessories Included
                </h3>
              </div>

              <div className="space-y-3">
                {accessories.map((acc) => (
                  <div key={acc.name} className="py-2">
                    <p className="text-sm font-semibold text-heading">{acc.name}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {acc.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default TechSpecsAndAccessories;
