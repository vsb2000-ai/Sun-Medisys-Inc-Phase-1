import { ArrowRight, ArrowDown } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import aboutHero from "@/assets/about-hero.jpg";

const AboutHero = () => {
  return (
    <section className="py-12 md:py-20 bg-[#f5f5f5]">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 bg-secondary/10 px-4 py-2 rounded-full">
              <span className="w-2 h-2 rounded-full bg-secondary" />
              <span className="font-semibold text-secondary text-xs tracking-wide">
                ABOUT SUN MEDISYS
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-[56px] font-extrabold leading-[1.1] text-heading">
              Precision that Defines{" "}
              <span className="text-primary italic">Modern Healthcare</span>
            </h1>

            <div className="space-y-4">
              <p className="text-lg text-muted-foreground leading-relaxed">
                Sun Medisys Inc. is a leading manufacturer of advanced physiotherapy and rehabilitation equipment, engineered to meet the evolving demands of modern clinical practice. Our devices are built with medical-grade components and undergo rigorous testing to ensure consistent therapeutic outcomes — empowering clinicians to deliver faster recovery and better patient results.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                What sets us apart is our commitment to making high-performance medical technology accessible. By streamlining our manufacturing processes and maintaining direct distribution channels, we offer equipment that matches — and often exceeds — the performance of international brands, at a significantly better price point. From electrotherapy units to laser systems, every product is designed for durability, precision, and ease of use.
              </p>
            </div>

            <div className="flex flex-wrap gap-4 pt-2">
              <Button size="lg" className="rounded-full px-8" asChild>
                <Link to="/contact">
                  Contact Us
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="rounded-full px-8" asChild>
                <a href="#innovation">
                  Explore Offerings
                  <ArrowDown className="ml-2 h-4 w-4" />
                </a>
              </Button>
            </div>
          </div>

          {/* Right Content - Image */}
          <div className="relative">
            <div className="rounded-3xl overflow-hidden shadow-lg">
              <img
                src={aboutHero}
                alt="Professional physiotherapy treatment setting at Sun Medisys partner clinic"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutHero;
