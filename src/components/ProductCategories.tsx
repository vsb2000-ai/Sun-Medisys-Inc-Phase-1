import { ArrowRight } from "lucide-react";

const ProductCategories = () => {
  const categories = [
    {
      name: "TENS Therapy Equipment",
      description: "Ergonomic height-adjustable with premium cushioning for optimal patient comfort and therapist access",
      icon: "⚡",
    },
    {
      name: "Ultrasound Therapy Equipment",
      description: "Ergonomic height-adjustable with premium cushioning for optimal patient comfort and therapist access",
      icon: "🔊",
    },
    {
      name: "LASER Therapy Equipment",
      description: "Ergonomic height-adjustable with premium cushioning for optimal patient comfort and therapist access",
      icon: "💡",
    },
    {
      name: "Interferential Therapy Equipment",
      description: "Ergonomic height-adjustable with premium cushioning for optimal patient comfort and therapist access",
      icon: "🌊",
    },
    {
      name: "Special Therapy Equipment",
      description: "Ergonomic height-adjustable with premium cushioning for optimal patient comfort and therapist access",
      icon: "🏥",
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-heading">Our Product Categories</h2>
          <p className="text-muted-foreground max-w-3xl mx-auto">
            Explore our comprehensive range of medical-grade rehabilitation tools designed for clinical excellence.
          </p>
        </div>

        {/* Categories Grid - 3 on top, 2 centered on bottom */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.slice(0, 3).map((category, index) => (
            <CategoryCard key={index} category={category} />
          ))}
        </div>
        
        {/* Bottom row - 2 cards centered */}
        <div className="grid md:grid-cols-2 gap-8 mt-8 max-w-4xl mx-auto">
          {categories.slice(3).map((category, index) => (
            <CategoryCard key={index + 3} category={category} />
          ))}
        </div>
      </div>
    </section>
  );
};

interface CategoryCardProps {
  category: {
    name: string;
    description: string;
    icon: string;
  };
}

const CategoryCard = ({ category }: CategoryCardProps) => {
  return (
    <div className="group bg-[#D9F5FF] border border-[#efefef] rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer">
      {/* Category Image Container */}
      <div className="bg-secondary/10 rounded-t-2xl h-64 flex items-center justify-center overflow-hidden">
        <span className="text-7xl transform transition-transform duration-500 ease-out group-hover:scale-110">
          {category.icon}
        </span>
      </div>
      
      {/* Category Info */}
      <div className="p-6">
        <h3 className="text-xl font-bold mb-2 text-heading">{category.name}</h3>
        <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
          {category.description}
        </p>
        
        {/* Link with smooth animation on card hover */}
        <a
          href="#"
          className="inline-flex items-center text-secondary font-medium text-sm"
        >
          <span className="relative after:content-[''] after:absolute after:w-full after:scale-x-0 after:h-0.5 after:bottom-0 after:left-0 after:bg-secondary after:origin-bottom-left after:transition-transform after:duration-300 group-hover:after:scale-x-100">
            Explore Category
          </span>
          <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </a>
      </div>
    </div>
  );
};

export default ProductCategories;
