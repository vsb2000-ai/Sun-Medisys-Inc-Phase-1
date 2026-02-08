import { FlaskConical, Factory, Palette, Stethoscope, Cpu, Settings } from "lucide-react";

const offerings = [
  {
    icon: FlaskConical,
    title: "Medical Device R&D",
    description:
      "In-house research and development focused on next-generation physiotherapy and rehabilitation technologies.",
  },
  {
    icon: Factory,
    title: "Manufacturing",
    description:
      "State-of-the-art production facilities delivering precision-engineered medical devices at scale.",
  },
  {
    icon: Palette,
    title: "OEM Branding",
    description:
      "White-label and custom branding solutions for distributors and healthcare companies worldwide.",
  },
  {
    icon: Stethoscope,
    title: "Clinical Validation",
    description:
      "Rigorous clinical testing and validation protocols ensuring every device meets therapeutic efficacy standards.",
  },
  {
    icon: Cpu,
    title: "PCB & Architecture",
    description:
      "Custom PCB design and system architecture tailored for medical-grade performance and reliability.",
  },
  {
    icon: Settings,
    title: "Product Engineering",
    description:
      "End-to-end product engineering from concept through production-ready designs with full documentation.",
  },
];

const InnovationPrecision = () => {
  return (
    <section id="innovation" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-secondary/10 px-4 py-2 rounded-full mb-6">
            <span className="w-2 h-2 rounded-full bg-secondary" />
            <span className="font-semibold text-secondary text-xs tracking-wide">
              WHAT WE DO
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-heading mb-4">
            Innovation &{" "}
            <span className="text-primary italic">Precision</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            From concept to clinic — we deliver comprehensive solutions across
            the entire medical device lifecycle.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {offerings.map((item, index) => {
            const IconComp = item.icon;
            return (
              <div
                key={index}
                className="bg-card rounded-2xl p-6 border border-border/50 shadow-md transition-all duration-300 hover:shadow-[0_8px_30px_rgba(33,185,242,0.15)]"
              >
                <div className="h-12 w-12 rounded-xl bg-secondary/10 flex items-center justify-center mb-5">
                  <IconComp className="h-6 w-6 text-secondary" />
                </div>
                <h3 className="text-lg font-bold text-heading mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default InnovationPrecision;
