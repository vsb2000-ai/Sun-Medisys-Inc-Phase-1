import { Search, Box, TestTubeDiagonal, CheckCircle2, ArrowRight } from "lucide-react";

const steps = [
  {
    icon: Search,
    phase: "Phase 1",
    title: "Conceptualization & Research",
    description:
      "Market analysis, clinical need identification, and feasibility studies to define product scope and therapeutic objectives.",
  },
  {
    icon: Box,
    phase: "Phase 2",
    title: "Prototyping & Simulation",
    description:
      "Rapid prototyping with CAD modeling, PCB design, and functional simulations to validate core engineering concepts.",
  },
  {
    icon: TestTubeDiagonal,
    phase: "Phase 3",
    title: "Iterative Clinical Testing",
    description:
      "Multi-stage clinical trials with healthcare professionals to refine performance, safety, and user experience.",
  },
  {
    icon: CheckCircle2,
    phase: "Phase 4",
    title: "Final Performance Validation",
    description:
      "Comprehensive quality assurance, certification compliance (CE, ISO), and production-readiness verification.",
  },
];

const RnDCycle = () => {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-secondary/10 px-4 py-2 rounded-full mb-6">
            <span className="w-2 h-2 rounded-full bg-secondary" />
            <span className="font-semibold text-secondary text-xs tracking-wide">
              OUR PROCESS
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-heading mb-4">
            Precision Through Innovation:{" "}
            <span className="text-primary italic">Our R&D Cycle</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A rigorous, four-phase development process that transforms ideas
            into market-ready medical devices.
          </p>
        </div>

        {/* Timeline */}
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-4 gap-6 relative">
            {steps.map((step, index) => {
              const IconComp = step.icon;
              const isLast = index === steps.length - 1;
              return (
                <div key={index} className="relative">
                  {/* Card */}
                  <div className="bg-card rounded-2xl p-6 border border-border/50 shadow-md h-full transition-all duration-300 hover:shadow-[0_8px_30px_rgba(33,185,242,0.15)]">
                    {/* Phase badge */}
                    <span className="text-xs font-bold text-secondary tracking-wider mb-3 block">
                      {step.phase}
                    </span>

                    {/* Icon */}
                    <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                      <IconComp className="h-6 w-6 text-primary" />
                    </div>

                    <h3 className="text-base font-bold text-heading mb-2">
                      {step.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  {/* Connector Arrow (hidden on last and on mobile) */}
                  {!isLast && (
                    <div className="hidden md:flex absolute top-1/2 -right-3 transform -translate-y-1/2 z-10">
                      <ArrowRight className="h-5 w-5 text-secondary" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default RnDCycle;
