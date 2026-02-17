import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import placeholderImg from "@/assets/products/placeholder-product.jpg";

interface FeaturedProduct {
  id: string;
  name: string;
  description: string;
  image: string;
}

const FeaturedProducts = () => {
  const { data: products = [], isLoading } = useQuery({
    queryKey: ["featured-products"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("products")
        .select("id, name, description, image")
        .eq("featured", true)
        .order("name")
        .limit(6);
      if (error) throw error;
      return data as FeaturedProduct[];
    },
  });

  if (isLoading) return null;
  if (products.length === 0) return null;

  return (
    <section id="products" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-heading">Featured Products</h2>
          <p className="text-muted-foreground max-w-3xl mx-auto">
            Explore our comprehensive range of medical-grade rehabilitation tools designed for clinical excellence.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div key={product.id} className="group bg-card rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer">
              <div className="rounded-t-2xl overflow-hidden bg-secondary-foreground">
                <img
                  src={product.image || placeholderImg}
                  alt={product.name}
                  className="w-full h-auto object-cover transform transition-transform duration-500 ease-out group-hover:scale-110"
                />
              </div>
              <div className="p-6 bg-[#f2fdfc]">
                <h3 className="text-xl font-bold mb-2 text-heading">{product.name}</h3>
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                  {product.description}
                </p>
                <Link to="/products" className="inline-flex items-center text-secondary font-medium text-sm">
                  <span className="relative after:content-[''] after:absolute after:w-full after:scale-x-0 after:h-0.5 after:bottom-0 after:left-0 after:bg-secondary after:origin-bottom-left after:transition-transform after:duration-300 group-hover:after:scale-x-100">
                    View Product
                  </span>
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
