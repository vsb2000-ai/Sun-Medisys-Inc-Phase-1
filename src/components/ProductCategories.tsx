import { ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const ProductCategories = () => {
  const categories = [
    {
      name: "TENS Therapy Equipment",
      description: "High-tech TENS devices optimize electrical nerve stimulation to effectively manage pain conditions and help patient rehabilitation.",
      icon: "⚡",
      color: "from-yellow-50 to-amber-100",
    },
    {
      name: "Ultrasound Therapy Equipment",
      description: "Experience highly adjustable ultrasound with precision for delivering ultra therapy with customized treatment levels.",
      icon: "🔊",
      color: "from-blue-50 to-cyan-100",
    },
    {
      name: "LASER Therapy Equipment",
      description: "Experience highly adjustable LASER with precision for delivering targeted therapy with customized treatment.",
      icon: "💡",
      color: "from-red-50 to-orange-100",
    },
    {
      name: "Interferential Therapy Equipment",
      description: "High-tech IFT device optimize electrical stimulation to effectively provide deep tissue treatment and rehabilitation.",
      icon: "🌊",
      color: "from-green-50 to-emerald-100",
    },
    {
      name: "Special Therapy Equipment",
      description: "Experience highly adjustable Multi Rehabilitation equipment with precision for delivering customized treatment.",
      icon: "🏥",
      color: "from-purple-50 to-violet-100",
    },
    {
      name: "Combination Units",
      description: "Multi-modal therapy systems combining multiple treatment modalities for versatile clinical applications.",
      icon: "🔧",
      color: "from-pink-50 to-rose-100",
    },
  ];

  return (
    <section className="py-20 md:py-28 bg-muted/50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Product Categories</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Explore our comprehensive range of medical-grade rehabilitation devices designed for clinical excellence.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category, index) => (
            <Card 
              key={index} 
              className="group hover:shadow-xl transition-all duration-300 cursor-pointer border-0 shadow-md overflow-hidden"
            >
              <CardContent className="p-0">
                {/* Category Image */}
                <div className={`bg-gradient-to-br ${category.color} h-48 flex items-center justify-center relative overflow-hidden`}>
                  <span className="text-6xl group-hover:scale-110 transition-transform duration-300">{category.icon}</span>
                </div>
                
                {/* Content */}
                <div className="p-6 bg-white">
                  <h3 className="text-lg font-semibold mb-2 text-heading group-hover:text-primary transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                    {category.description}
                  </p>
                  <a 
                    href="#" 
                    className="inline-flex items-center text-sm text-primary font-medium"
                  >
                    Explore Category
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

export default ProductCategories;
