import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import ultrasoundImg from "@/assets/products/ultrasound-therapy.webp";
import tecarImg from "@/assets/products/tecar-therapy.webp";
import laserImg from "@/assets/products/laser-therapy.webp";

const FeaturedProducts = () => {
  const products = [{
    name: "448K TECAR Therapy Unit",
    description: "Ergonomic height-adjustable with premium cushioning for optimal patient comfort and therapist access",
    image: tecarImg
  }, {
    name: "1 MHz Ultrasound Therapy Unit",
    description: "Ergonomic height-adjustable with premium cushioning for optimal patient comfort and therapist access",
    image: ultrasoundImg
  }, {
    name: "Dual Probe LASER Therapy Unit",
    description: "Ergonomic height-adjustable with premium cushioning for optimal patient comfort and therapist access",
    image: laserImg
  }];
  return <section id="products" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-heading">Featured Products</h2>
          <p className="text-muted-foreground max-w-3xl mx-auto">
            Explore our comprehensive range of medical-grade rehabilitation tools designed for clinical excellence.
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => <div key={index} className="group bg-card rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer">
              {/* Product Image Container */}
              <div className="rounded-t-2xl overflow-hidden bg-secondary-foreground">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-auto object-cover transform transition-transform duration-500 ease-out group-hover:scale-110"
                />
              </div>
              
              {/* Product Info */}
              <div className="p-6 bg-[#f2fdfc]">
                <h3 className="text-xl font-bold mb-2 text-heading">{product.name}</h3>
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                  {product.description}
                </p>
                
                {/* Link with smooth animation on card hover */}
                <Link to="/products" className="inline-flex items-center text-secondary font-medium text-sm">
                  <span className="relative after:content-[''] after:absolute after:w-full after:scale-x-0 after:h-0.5 after:bottom-0 after:left-0 after:bg-secondary after:origin-bottom-left after:transition-transform after:duration-300 group-hover:after:scale-x-100">
                    View Product
                  </span>
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>)}
        </div>
      </div>
    </section>;
};
export default FeaturedProducts;