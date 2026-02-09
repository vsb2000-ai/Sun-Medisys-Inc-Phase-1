import { ArrowRight, Check, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const stages = [
  {
    label: "Before Purchase",
    benefits: [
      "Guidance from Product Expert",
      "Product Technical Sheet, Manual & Demo Video",
    ],
  },
  {
    label: "After Purchase",
    benefits: [
      "Free Technical Support",
      "Repair & Replacement Policy",
    ],
  },
  {
    label: "Long Term",
    benefits: [
      "Durable Replacement Parts & Components",
      "Stable Performance over the Years",
    ],
  },
];

const TeamCTA = () => {
  return (
    <section className="relative py-20 md:py-28 bg-heading overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 pointer-events-none select-none">
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-[30rem] h-[30rem] rounded-full bg-secondary/8 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[50rem] h-[50rem] rounded-full bg-primary/5 blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-16 md:mb-20">
          <div className="inline-flex items-center gap-2 bg-primary/20 text-secondary px-4 py-1.5 rounded-full text-sm font-semibold mb-6 tracking-wide">
            <Sparkles className="h-4 w-4" />
            More Than Just a Product
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold !text-white mb-5 leading-tight max-w-3xl mx-auto">
            A Partnership That Goes{" "}
            <span className="text-secondary">Beyond the Sale</span>
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto text-lg">
            We don't just sell equipment — we invest in your success at every
            stage. Here's what sets us apart.
          </p>
        </div>

        {/* Benefits — staggered asymmetric layout */}
        <div className="grid md:grid-cols-3 gap-6 md:gap-8 max-w-5xl mx-auto mb-16 md:mb-20">
          {stages.map((stage, i) => (
            <div
              key={stage.label}
              className={`relative group ${
                i === 1 ? "md:-mt-4" : i === 2 ? "md:mt-8" : ""
              }`}
            >
              {/* Glow border effect */}
              <div className="absolute -inset-px rounded-2xl bg-gradient-to-b from-secondary/30 via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative rounded-2xl bg-white/[0.04] backdrop-blur-sm border border-white/[0.08] p-7 md:p-8 h-full transition-all duration-500 group-hover:bg-white/[0.07] group-hover:border-white/[0.15]">
                {/* Stage label */}
                <span className="inline-block text-xs font-bold tracking-[0.2em] uppercase text-secondary mb-5">
                  {stage.label}
                </span>

                {/* Benefits */}
                <ul className="space-y-4">
                  {stage.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-3">
                      <span className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full bg-secondary/20 flex items-center justify-center">
                        <Check className="h-3 w-3 text-secondary" />
                      </span>
                      <span className="text-white/80 text-[0.95rem] leading-relaxed">
                        {benefit}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="flex items-center justify-center gap-3 mb-12">
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-white/20" />
          <span className="text-white/30 text-sm font-medium tracking-widest uppercase">
            Get Started
          </span>
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-white/20" />
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-4">
          <Button
            size="lg"
            className="rounded-full px-10 py-6 text-base font-semibold bg-secondary text-white hover:bg-secondary/90 shadow-lg shadow-secondary/25 transition-all duration-300 hover:shadow-xl hover:shadow-secondary/30 hover:-translate-y-0.5"
            asChild
          >
            <Link to="/contact">
              Become Our Distributor
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="rounded-full px-10 py-6 text-base font-semibold border-2 border-white/20 text-white bg-transparent hover:bg-white/10 hover:border-white/30 transition-all duration-300 hover:-translate-y-0.5"
            asChild
          >
            <Link to="/contact#inquiry">Request a Quote</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default TeamCTA;
