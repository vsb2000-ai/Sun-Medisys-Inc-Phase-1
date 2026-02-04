import { Award, DollarSign, Wrench, Globe, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const WhyChooseUs = () => {
  const features = [
    {
      icon: Award,
      title: "Premium Build",
      description: "Sun Medisys offers premium-grade physiotherapy equipment made from the highest quality materials.",
      color: "bg-blue-500",
    },
    {
      icon: DollarSign,
      title: "Cost Effective",
      description: "Build on self-healing with machines and solutions made for the modern practice needs.",
      color: "bg-emerald-500",
    },
    {
      icon: Wrench,
      title: "Easy Service",
      description: "Self-helps our medical-grade machines and progress safely in your healing.",
      color: "bg-amber-500",
    },
    {
      icon: Globe,
      title: "Global Shipping",
      description: "Sun Medisys practices global distribution to bring quality physiotherapy machines.",
      color: "bg-violet-500",
    },
  ];

  return (
    <section id="about" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-14 gap-4">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose Sun Medisys Inc?</h2>
            <p className="text-muted-foreground max-w-2xl">
              Explore our comprehensive range of medical-grade rehabilitation devices designed for clinical excellence.
            </p>
          </div>
          <a href="#" className="inline-flex items-center text-primary font-medium hover:gap-2 transition-all whitespace-nowrap">
            Explore Certifications
            <ArrowRight className="ml-1 h-4 w-4" />
          </a>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <Card key={index} className="text-left border-0 shadow-md hover:shadow-lg transition-shadow bg-white">
                <CardContent className="p-6">
                  {/* Icon */}
                  <div className={`h-12 w-12 rounded-xl ${feature.color} flex items-center justify-center mb-5`}>
                    <IconComponent className="h-6 w-6 text-white" />
                  </div>
                  
                  {/* Content */}
                  <h3 className="text-lg font-semibold mb-3 text-heading">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
