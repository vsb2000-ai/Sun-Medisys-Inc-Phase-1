import { ArrowRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

const HeroSection = () => {
  const stats = [
    { value: "10K+", label: "Units Sold" },
    { value: "15+", label: "Years Experience" },
    { value: "2 Year", label: "Warranty" },
    { value: "ISO, CE", label: "Certified" },
  ];

  return (
    <section className="py-12 md:py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-accent px-4 py-2 rounded-full">
              <span className="text-sm font-medium text-heading">MADE IN INDIA</span>
              <span>🇮🇳</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              Advanced Solutions for{" "}
              <span className="italic text-primary">Modern</span> Rehabilitation
            </h1>

            {/* Description */}
            <p className="text-lg text-muted-foreground max-w-lg">
              Empowering healthcare professionals with innovative physiotherapy equipment 
              designed for superior patient outcomes and clinical efficiency.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4">
              <Button size="lg" asChild>
                <a href="#inquiry">
                  Get Product Price
                  <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a href="#products">Explore Catalog</a>
              </Button>
            </div>
          </div>

          {/* Right Content - Image with Floating Card */}
          <div className="relative">
            {/* Product Image Placeholder */}
            <div className="bg-accent rounded-3xl p-8 aspect-square flex items-center justify-center">
              <div className="text-center">
                <div className="w-48 h-48 mx-auto bg-primary/10 rounded-2xl flex items-center justify-center mb-4">
                  <span className="text-6xl">🏥</span>
                </div>
                <p className="text-muted-foreground">Physiotherapy Equipment</p>
              </div>
            </div>

            {/* Floating Testimonial Card */}
            <div className="absolute -bottom-6 -left-6 bg-background rounded-xl shadow-lg p-4 max-w-[240px] border border-border">
              <div className="flex gap-1 mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-secondary text-secondary" />
                ))}
              </div>
              <p className="text-sm text-muted-foreground mb-2">
                "Excellent equipment quality and outstanding after-sales support."
              </p>
              <p className="text-xs font-medium text-heading">— Dr. Sharma, Mumbai</p>
            </div>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 py-8 border-t border-b border-border">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-heading">{stat.value}</div>
              <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
