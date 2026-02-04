import { Award, DollarSign, Wrench, Globe } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const WhyChooseUs = () => {
  const features = [
    {
      icon: Award,
      title: "Premium Build",
      description: "High-quality materials and precision engineering for lasting durability and performance.",
    },
    {
      icon: DollarSign,
      title: "Cost Effective",
      description: "Competitive pricing without compromising on quality, maximizing value for your investment.",
    },
    {
      icon: Wrench,
      title: "Easy Service",
      description: "Hassle-free maintenance with readily available spare parts and responsive support.",
    },
    {
      icon: Globe,
      title: "Global Shipping",
      description: "Worldwide delivery with secure packaging and reliable logistics partners.",
    },
  ];

  return (
    <section id="about" className="py-16 md:py-24 bg-muted">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose Sun Medisys?</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            We are committed to providing healthcare professionals with reliable, 
            high-quality physiotherapy equipment backed by exceptional service.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <Card key={index} className="text-center bg-background border-0 shadow-sm">
                <CardContent className="p-6">
                  {/* Icon */}
                  <div className="h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <IconComponent className="h-8 w-8 text-primary" />
                  </div>
                  
                  {/* Content */}
                  <h3 className="text-lg font-semibold mb-2 text-heading">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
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
