import { ArrowRight } from "lucide-react";
import { 
  PremiumBuildIcon, 
  CostEffectiveIcon, 
  EasyServiceIcon, 
  GlobalShippingIcon 
} from "./icons/WhyChooseIcons";

const WhyChooseUs = () => {
  const features = [
    {
      icon: PremiumBuildIcon,
      title: "Premium Build",
      description: "Built to last with medical grade materials and rigorous quality testing.",
    },
    {
      icon: CostEffectiveIcon,
      title: "Cost Effective",
      description: "Built to last with medical grade materials and rigorous quality testing.",
    },
    {
      icon: EasyServiceIcon,
      title: "Easy Service",
      description: "Built to last with medical grade materials and rigorous quality testing.",
    },
    {
      icon: GlobalShippingIcon,
      title: "Global Shipping",
      description: "Built to last with medical grade materials and rigorous quality testing.",
    },
  ];

  return (
    <section id="about" className="py-16 md:py-24 bg-muted">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12 gap-6">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-heading italic">
              Why Choose Sun Medisys Inc?
            </h2>
            <p className="text-muted-foreground max-w-2xl">
              Explore our comprehensive range of medical-grade rehabilitation tools designed for clinical excellence.
            </p>
          </div>
          
          {/* Explore More Link */}
          <a
            href="#"
            className="inline-flex items-center text-secondary font-medium shrink-0 group"
          >
            <span className="relative after:content-[''] after:absolute after:w-full after:scale-x-0 after:h-0.5 after:bottom-0 after:left-0 after:bg-secondary after:origin-bottom-left after:transition-transform after:duration-300 group-hover:after:scale-x-100">
              Explore More About Us
            </span>
            <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <div 
                key={index} 
                className="bg-card rounded-2xl p-6 transition-all duration-300 hover:shadow-[0_8px_30px_rgba(33,185,242,0.15)]"
              >
                {/* Icon */}
                <div className="h-12 w-12 rounded-xl bg-secondary/10 flex items-center justify-center mb-5">
                  <IconComponent className="h-7 w-7 text-secondary" />
                </div>
                
                {/* Content */}
                <h3 className="text-lg font-bold mb-2 text-heading">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
