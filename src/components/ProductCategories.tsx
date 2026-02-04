import { ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const ProductCategories = () => {
  const categories = [
    {
      name: "TENS Therapy Equipment",
      description: "Electrical nerve stimulation devices for pain management",
      icon: "⚡",
    },
    {
      name: "Ultrasound Therapy",
      description: "High-frequency ultrasound for deep tissue treatment",
      icon: "🔊",
    },
    {
      name: "LASER Therapy",
      description: "Low-level laser systems for tissue repair",
      icon: "💡",
    },
    {
      name: "Interferential Therapy",
      description: "IFT devices for pain relief and muscle stimulation",
      icon: "🌊",
    },
    {
      name: "Special Therapy Equipment",
      description: "Specialized rehabilitation and therapy devices",
      icon: "🏥",
    },
    {
      name: "Combination Units",
      description: "Multi-modal therapy systems for versatile treatment",
      icon: "🔧",
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Product Categories</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Explore our comprehensive range of physiotherapy equipment categories 
            designed to meet diverse clinical needs.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category, index) => (
            <Card 
              key={index} 
              className="group hover:shadow-lg hover:border-primary/20 transition-all cursor-pointer"
            >
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  {/* Icon */}
                  <div className="h-14 w-14 rounded-xl bg-accent flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl">{category.icon}</span>
                  </div>
                  
                  {/* Content */}
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold mb-1 text-heading group-hover:text-primary transition-colors">
                      {category.name}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-3">
                      {category.description}
                    </p>
                    <span className="inline-flex items-center text-sm text-primary font-medium">
                      Explore Category
                      <ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductCategories;
