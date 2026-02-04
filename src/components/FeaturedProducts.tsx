import { ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const FeaturedProducts = () => {
  const products = [
    {
      name: "4&4K TENS Therapy Unit",
      description: "Experience highly adjustable electrotherapy with precision in delivering targeted electrical stimulation for rapid pain relief.",
      image: "⚡",
      color: "from-blue-50 to-blue-100",
    },
    {
      name: "1 MHz Ultrasound Therapy Unit",
      description: "Experience highly adjustable ultrasound with precision in delivering ultra therapy with customized treatment power.",
      image: "🔊",
      color: "from-cyan-50 to-cyan-100",
    },
    {
      name: "Dual Pocket AEBS Therapy Unit",
      description: "Experience highly adjustable electrotherapy with precision in delivering targeted electrical stimulation for rapid pain relief.",
      image: "💡",
      color: "from-indigo-50 to-indigo-100",
    },
  ];

  return (
    <section id="products" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Products</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Explore our comprehensive range of medical-grade rehabilitation devices designed for clinical excellence.
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-0 shadow-md overflow-hidden">
              <CardContent className="p-0">
                {/* Product Image */}
                <div className={`bg-gradient-to-br ${product.color} h-56 flex items-center justify-center`}>
                  <span className="text-7xl group-hover:scale-110 transition-transform duration-300">{product.image}</span>
                </div>
                
                {/* Product Info */}
                <div className="p-6">
                  <h3 className="text-lg font-semibold mb-2 text-heading">{product.name}</h3>
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{product.description}</p>
                  
                  {/* Link */}
                  <a
                    href="#"
                    className="inline-flex items-center text-sm text-primary font-medium hover:gap-2 transition-all"
                  >
                    View Product
                    <ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
