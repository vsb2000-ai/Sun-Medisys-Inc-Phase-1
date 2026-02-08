import { Eye, Target, Heart, Shield, Users, Lightbulb } from "lucide-react";

const pillars = [
  {
    icon: Eye,
    title: "Our Vision",
    description:
      "To become the most trusted global partner in physiotherapy device manufacturing — enabling clinics worldwide to deliver exceptional patient care through accessible, high-performance technology.",
    accent: "primary",
  },
  {
    icon: Target,
    title: "Our Mission",
    description:
      "To design, manufacture, and deliver precision-engineered medical rehabilitation equipment that empowers healthcare professionals with reliable, affordable, and clinically validated tools for faster patient recovery.",
    accent: "secondary",
  },
];

const coreValues = [
  {
    icon: Shield,
    title: "Quality First",
    description: "Every device undergoes rigorous testing to meet international medical standards.",
  },
  {
    icon: Heart,
    title: "Patient-Centric",
    description: "Our designs prioritize therapeutic outcomes and patient comfort above all.",
  },
  {
    icon: Users,
    title: "Trust & Transparency",
    description: "Long-term partnerships built on honest communication and reliable delivery.",
  },
  {
    icon: Lightbulb,
    title: "Continuous Innovation",
    description: "Relentless pursuit of better solutions through research and clinical feedback.",
  },
];

const VisionMission = () => {
  return (
    <section className="py-16 md:py-24 bg-muted">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-secondary/10 px-4 py-2 rounded-full mb-6">
            <span className="w-2 h-2 rounded-full bg-secondary" />
            <span className="font-semibold text-secondary text-xs tracking-wide">
              WHO WE ARE
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-heading mb-4">
            Vision, Mission &{" "}
            <span className="text-primary italic">Core Values</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Building long-term trust with partners and patients through a
            purpose-driven approach to healthcare innovation.
          </p>
        </div>

        {/* Vision & Mission Cards */}
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-12">
          {pillars.map((pillar, index) => {
            const IconComp = pillar.icon;
            const isSecondary = pillar.accent === "secondary";
            return (
              <div
                key={index}
                className={`rounded-2xl p-8 border ${
                  isSecondary
                    ? "bg-secondary/5 border-secondary/20"
                    : "bg-primary/5 border-primary/20"
                }`}
              >
                <div
                  className={`h-12 w-12 rounded-xl flex items-center justify-center mb-5 ${
                    isSecondary ? "bg-secondary/10" : "bg-primary/10"
                  }`}
                >
                  <IconComp
                    className={`h-6 w-6 ${
                      isSecondary ? "text-secondary" : "text-primary"
                    }`}
                  />
                </div>
                <h3 className="text-xl font-bold text-heading mb-3">
                  {pillar.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Core Values */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {coreValues.map((value, index) => {
            const IconComp = value.icon;
            return (
              <div
                key={index}
                className="bg-card rounded-2xl p-6 border border-border/50 shadow-md text-center transition-all duration-300 hover:shadow-[0_8px_30px_rgba(33,185,242,0.15)]"
              >
                <div className="h-12 w-12 rounded-xl bg-secondary/10 flex items-center justify-center mb-4 mx-auto">
                  <IconComp className="h-6 w-6 text-secondary" />
                </div>
                <h4 className="font-bold text-heading mb-2">{value.title}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {value.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default VisionMission;
