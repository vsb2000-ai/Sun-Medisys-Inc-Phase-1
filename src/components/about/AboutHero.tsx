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

            <p className="text-lg text-muted-foreground leading-relaxed">
              Sun Medisys Inc. manufactures advanced physiotherapy and rehabilitation equipment, built with medical-grade components for consistent therapeutic outcomes. We deliver high-performance devices that match international standards — at a significantly better price point.
            </p>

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
                className="w-full h-[500px] md:h-[600px] object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutHero;
