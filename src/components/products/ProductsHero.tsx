import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroBackground from "@/assets/products-hero-bg.jpg";

const ProductsHero = () => {
  return (
    <section className="relative min-h-[336px] md:min-h-[408px] flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <img
        src={heroBackground}
        alt="Advanced physiotherapy equipment"
        className="absolute inset-0 w-full h-full object-cover" />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-heading/70" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 py-12 max-w-2xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-extrabold text-white leading-tight mb-2 tracking-tight lg:text-4xl">
          Clinical Electrotherapy Equipment  
        </h1>
        <p className="text-lg text-white/80 mb-8 md:text-lg">
          Equipping Clinics with state-of-the-art physiotherapy modalities    
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Button size="lg" className="rounded-full px-8" asChild>
            <a href="#inquiry">
              Get Product Price
              <ArrowRight className="ml-2 h-4 w-4" />
            </a>
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="rounded-full px-8 border-white text-white hover:bg-white hover:text-heading bg-transparent"
            asChild>

            <a href="#browse-category">Explore Catalog</a>
          </Button>
        </div>
      </div>
    </section>);

};

export default ProductsHero;