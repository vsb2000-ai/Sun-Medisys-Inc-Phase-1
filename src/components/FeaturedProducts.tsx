import { ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const FeaturedProducts = () => {
  const products = [
    {
      name: "TENS Therapy Unit",
      description: "Advanced transcutaneous electrical nerve stimulation for effective pain management.",
      image: "⚡",
    },
    {
      name: "Ultrasound Therapy",
      description: "High-frequency therapeutic ultrasound for deep tissue healing and rehabilitation.",
      image: "🔊",
    },
    {
      name: "LASER Therapy System",
      description: "Low-level laser therapy equipment for accelerated tissue repair and pain relief.",
      image: "💡",
    },
  ];

  return (
    <section id="products" className="py-16 md:py-24 bg-muted">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Products</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Discover our range of advanced physiotherapy equipment designed for 
            healthcare professionals worldwide.
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <Card key={index} className="group hover:shadow-lg transition-shadow bg-background">
              <CardContent className="p-6">
                {/* Product Image */}
                <div className="bg-accent rounded-xl h-48 flex items-center justify-center mb-6">
                  <span className="text-6xl">{product.image}</span>
                </div>
                
                {/* Product Info */}
                <h3 className="text-xl font-semibold mb-2 text-heading">{product.name}</h3>
                <p className="text-muted-foreground mb-4">{product.description}</p>
                
                {/* Link */}
                <a
                  href="#"
                  className="inline-flex items-center text-primary font-medium group-hover:gap-2 transition-all"
                >
                  View Product
                  <ArrowRight className="ml-1 h-4 w-4" />
                </a>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
