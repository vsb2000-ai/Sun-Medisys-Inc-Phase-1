import { useEffect, useState } from "react";
import { ArrowRight, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/lib/supabase";
import heroProductFallback from "@/assets/hero-product.jpg";

interface HeroData {
  badge_text: string;
  title_line1: string;
  title_highlight: string;
  description: string;
  cta1_text: string;
  cta1_link: string;
  cta1_visible: boolean;
  cta2_text: string;
  cta2_link: string;
  cta2_visible: boolean;
  hero_image: string;
  pill_title: string;
  pill_description: string;
  stats: { value: string; label: string }[];
}

const fallback: HeroData = {
  badge_text: "TRUSTED BY 500+ CLINICS",
  title_line1: "Advanced Solutions for",
  title_highlight: "Modern Rehabilitation",
  description: "Equipping Clinics with state-of-the-art physiotherapy tables, electrotherapy devices, and mobility tools designed for faster patient recovery",
  cta1_text: "Get Product Price",
  cta1_link: "#inquiry",
  cta1_visible: true,
  cta2_text: "Explore Catalog",
  cta2_link: "#products",
  cta2_visible: true,
  hero_image: "",
  pill_title: "Patient Outcomes",
  pill_description: "Trusted by top-tier rehab centers",
  stats: [
    { value: "10K+", label: "UNITS SOLD" },
    { value: "15+", label: "YEARS EXP." },
    { value: "2 Year", label: "WARRANTY" },
    { value: "ISO, CE", label: "CERTIFICATES" },
  ],
};

const HeroSection = () => {
  const [hero, setHero] = useState<HeroData>(fallback);

  useEffect(() => {
    const fetch = async () => {
      try {
        const { data } = await supabase.from("hero_section").select("*").limit(1).single();
        if (data) {
          setHero({
            ...data,
            stats: typeof data.stats === "string" ? JSON.parse(data.stats) : data.stats,
          });
        }
      } catch {
        // Use fallback
      }
    };
    fetch();
  }, []);

  const heroImage = hero.hero_image || heroProductFallback;

  return (
    <section className="py-12 md:py-20 bg-[#f5f5f5]">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 bg-secondary/10 px-4 py-2 rounded-full">
              <span className="w-2 h-2 rounded-full bg-secondary" />
              <span className="font-semibold text-secondary text-xs tracking-wide">
                {hero.badge_text}
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-[56px] font-extrabold leading-[1.1] text-heading">
              {hero.title_line1}{" "}
              <span className="text-primary italic">{hero.title_highlight}</span>
            </h1>

            <p className="text-lg text-muted-foreground max-w-xl leading-relaxed">
              {hero.description}
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              {hero.cta1_visible && (
                <Button size="lg" className="rounded-full px-8" asChild>
                  <a href={hero.cta1_link}>
                    {hero.cta1_text}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              )}
              {hero.cta2_visible && (
                <Button size="lg" variant="outline" className="rounded-full px-8" asChild>
                  <a href={hero.cta2_link}>{hero.cta2_text}</a>
                </Button>
              )}
            </div>
          </div>

          {/* Right Content - Product Image */}
          <div className="relative">
            <div className="rounded-3xl overflow-hidden">
              <img src={heroImage} alt="Advanced Laser Therapy Unit - Sun Medisys" className="w-full h-auto object-cover" />
            </div>

            <div className="absolute bottom-6 right-6 bg-background rounded-xl shadow-lg p-4 gap-3 border border-border max-w-[280px] items-center justify-start flex flex-row py-[12px]">
              <div className="h-10 w-10 rounded-full bg-secondary/10 flex items-center justify-center shrink-0">
                <TrendingUp className="h-5 w-5 text-secondary" />
              </div>
              <div>
                <p className="text-sm font-semibold text-heading">{hero.pill_title}</p>
                <p className="text-xs text-muted-foreground">{hero.pill_description}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 py-8 border-t border-border">
          {hero.stats.map((stat, index) => (
            <div key={index} className="text-center">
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
