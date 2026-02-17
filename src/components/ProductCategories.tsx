import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useCategories } from "@/hooks/useProducts";

const ProductCategories = () => {
  const { data: categories = [], isLoading } = useCategories();

  if (isLoading) {
    return (
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 text-center">
          <p className="text-muted-foreground">Loading categories...</p>
        </div>
      </section>
    );
  }

  if (categories.length === 0) return null;

  // Split: first 3 on top row, rest centered below
  const topRow = categories.slice(0, 3);
  const bottomRow = categories.slice(3);

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-heading">
            Our Product Categories
          </h2>
          <p className="text-muted-foreground max-w-3xl mx-auto">
            Explore our comprehensive range of medical-grade rehabilitation
            tools designed for clinical excellence.
          </p>
        </div>

        {/* Top row */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {topRow.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>

        {/* Bottom row centered */}
        {bottomRow.length > 0 && (
          <div className="grid md:grid-cols-2 gap-8 mt-8 max-w-4xl mx-auto">
            {bottomRow.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

interface CategoryCardProps {
  category: {
    id: string;
    name: string;
    description: string;
    image: string;
  };
}

const CategoryCard = ({ category }: CategoryCardProps) => {
  return (
    <Link
      to={`/products?category=${category.id}`}
      className="group bg-card rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer block"
    >
      {/* Category Image */}
      <div className="rounded-t-2xl overflow-hidden bg-white aspect-[4/3]">
        {category.image ? (
          <img
            src={category.image}
            alt={category.name}
            className="w-full h-full object-cover transform transition-transform duration-500 ease-out group-hover:scale-110"
          />
        ) : (
          <div className="w-full h-full bg-muted flex items-center justify-center text-muted-foreground">
            No image
          </div>
        )}
      </div>

      {/* Category Info */}
      <div className="p-6 bg-[#f2fdfc]">
        <h3 className="text-xl font-bold mb-2 text-heading">{category.name}</h3>
        <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
          {category.description}
        </p>
        <span className="inline-flex items-center text-secondary font-medium text-sm">
          <span className="relative after:content-[''] after:absolute after:w-full after:scale-x-0 after:h-0.5 after:bottom-0 after:left-0 after:bg-secondary after:origin-bottom-left after:transition-transform after:duration-300 group-hover:after:scale-x-100">
            Explore Category
          </span>
          <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
};

export default ProductCategories;
