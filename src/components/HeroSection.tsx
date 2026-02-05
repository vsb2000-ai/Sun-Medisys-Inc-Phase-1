import { ArrowRight, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroProduct from "@/assets/hero-product.jpg";

const HeroSection = () => {
  const stats = [
    { value: "10K+", label: "UNITS SOLD" },
    { value: "15+", label: "YEARS EXP." },
    { value: "2 Year", label: "WARRANTY" },
    { value: "ISO, CE", label: "CERTIFICATES" },
  ];

  return (
    <section className="py-12 md:py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-secondary/10 px-4 py-2 rounded-full">
              <span className="w-2 h-2 rounded-full bg-secondary" />
              <span className="font-semibold text-secondary text-xs tracking-wide">
                TRUSTED BY 500+ CLINICS
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl md:text-5xl lg:text-[56px] font-extrabold leading-[1.1] text-heading">
              Advanced Solutions for{" "}
              <span className="text-primary italic">Modern Rehabilitation</span>
            </h1>

            {/* Description */}
            <p className="text-lg text-muted-foreground max-w-xl leading-relaxed">
              Equipping Clinics with state-of-the-art physiotherapy tables,
              electrotherapy devices, and mobility tools designed for faster patient
              recovery
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 pt-2">
              <Button size="lg" className="rounded-full px-8" asChild>
                <a href="#inquiry">
                  Get Product Price
                  <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </Button>
              <Button size="lg" variant="outline" className="rounded-full px-8" asChild>
                <a href="#products">Explore Catalog</a>
              </Button>
            </div>
          </div>

          {/* Right Content - Product Image */}
          <div className="relative">
            <div className="rounded-3xl overflow-hidden">
              <img
                src={heroProduct}
                alt="Advanced Laser Therapy Unit - Sun Medisys"
                className="w-full h-auto object-cover"
              />
            </div>

            {/* Floating Card */}
            <div className="absolute bottom-6 right-6 bg-background rounded-xl shadow-lg p-4 flex items-center gap-3 border border-border max-w-[280px]">
              <div className="h-10 w-10 rounded-full bg-secondary/10 flex items-center justify-center shrink-0">
                <TrendingUp className="h-5 w-5 text-secondary" />
              </div>
              <div>
                <p className="text-sm font-semibold text-heading">Patient Outcomes</p>
                <p className="text-xs text-muted-foreground">Trusted by top-tier rehab centers</p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 py-8 border-t border-border">
          {stats.map((stat, index) => (
            <div key={index} className="text-left">
              <div className="text-2xl md:text-3xl font-extrabold text-heading">{stat.value}</div>
              <div className="text-xs text-muted-foreground mt-1 tracking-wide">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;