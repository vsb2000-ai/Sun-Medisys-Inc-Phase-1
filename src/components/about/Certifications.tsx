import { ShieldCheck, Award, BadgeCheck, Building2 } from "lucide-react";

const certifications = [
  {
    icon: ShieldCheck,
    title: "CE Certified",
    description:
      "All products meet European Conformity standards for safety and performance in medical devices.",
  },
  {
    icon: Award,
    title: "ISO 13485",
    description:
      "Quality Management System certified for design and manufacturing of medical devices.",
  },
  {
    icon: BadgeCheck,
    title: "GMP Compliant",
    description:
      "Good Manufacturing Practice standards ensuring consistent quality control across production.",
  },
  {
    icon: Building2,
    title: "Udyam Registered",
    description:
      "Officially registered MSME enterprise recognized by the Government of India.",
  },
];

const Certifications = () => {
  return (
    <section className="py-16 md:py-24 bg-muted">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-secondary/10 px-4 py-2 rounded-full mb-6">
            <span className="w-2 h-2 rounded-full bg-secondary" />
            <span className="font-semibold text-secondary text-xs tracking-wide">
              TRUST & COMPLIANCE
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-heading mb-4">
            Committed to{" "}
            <span className="text-primary italic">Quality Standards</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Our certifications reflect our unwavering dedication to
            manufacturing medical devices that meet the highest global
            standards.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {certifications.map((cert, index) => {
            const IconComp = cert.icon;
            return (
              <div
                key={index}
                className="bg-card rounded-2xl p-6 border border-border/50 shadow-md text-center transition-all duration-300 hover:shadow-[0_8px_30px_rgba(33,185,242,0.15)]"
              >
                <div className="h-14 w-14 rounded-xl bg-primary/10 flex items-center justify-center mb-5 mx-auto">
                  <IconComp className="h-7 w-7 text-primary" />
                </div>
                <h3 className="text-lg font-bold text-heading mb-2">
                  {cert.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {cert.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
