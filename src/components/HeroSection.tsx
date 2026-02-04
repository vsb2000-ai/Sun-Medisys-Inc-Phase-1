import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const HeroSection = () => {
  const stats = [
    { value: "10K+", label: "UNITS SOLD" },
    { value: "15+", label: "YEARS OF EXCELLENCE" },
    { value: "2 Year", label: "WARRANTY" },
    { value: "ISO, CE", label: "CERTIFIED" },
  ];

  return (
    <section className="relative bg-gradient-to-br from-heading via-heading to-[hsl(248,60%,18%)] pt-8 pb-16 md:pb-24 overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2"></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-secondary/20 border border-secondary/30 px-4 py-2 rounded-full">
              <span className="text-xs font-semibold tracking-wider text-secondary">PHYSIO-THERAPISTS' CHOICE</span>
              <span>🇮🇳</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-white">
              Advanced Solutions<br />
              for <span className="italic text-primary font-semibold">Modern</span><br />
              Rehabilitation
            </h1>

            {/* Description */}
            <p className="text-lg text-white/70 max-w-lg">
              Equipping Clinics with state-of-the-art physiotherapy lasers, 
              electrotherapy machines, and exercise therapy equipment for faster patient 
              recovery.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white rounded-lg" asChild>
                <a href="#inquiry">
                  Get Product Price
                  <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </Button>
              <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 rounded-lg" asChild>
                <a href="#products">Explore Catalog</a>
              </Button>
            </div>
          </div>

          {/* Right Content - Image with Floating Card */}
          <div className="relative">
            {/* Product Image */}
            <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm rounded-3xl p-6 border border-white/10">
              <div className="bg-white rounded-2xl p-8 aspect-[4/3] flex items-center justify-center">
                <div className="text-center">
                  <div className="w-full h-48 bg-gradient-to-br from-accent to-muted rounded-xl flex items-center justify-center mb-4">
                    <span className="text-7xl">🏥</span>
                  </div>
                  <p className="text-muted-foreground text-sm">Premium Physiotherapy Equipment</p>
                </div>
              </div>
            </div>

            {/* Floating Testimonial Card */}
            <div className="absolute -bottom-4 right-4 md:right-8 bg-white rounded-xl shadow-xl p-4 max-w-[200px] border border-border">
              <div className="flex items-center gap-2 mb-2">
                <div className="h-8 w-8 rounded-full bg-secondary/20 flex items-center justify-center">
                  <span className="text-secondary text-sm">📊</span>
                </div>
                <span className="font-semibold text-heading text-sm">Patient Outcomes</span>
              </div>
              <p className="text-xs text-muted-foreground">
                Tracking your patient's progress with evidence-based results
              </p>
            </div>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-white">{stat.value}</div>
              <div className="text-xs text-white/60 mt-1 tracking-wider">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
