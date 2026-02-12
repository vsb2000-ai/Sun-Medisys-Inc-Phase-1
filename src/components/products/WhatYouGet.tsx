import { Check, Sparkles } from "lucide-react";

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
    benefits: ["Free Technical Support", "Repair & Replacement Policy"],
  },
  {
    label: "Long Term",
    benefits: [
      "Durable Replacement Parts & Components",
      "Stable Performance over the Years",
    ],
  },
];

const WhatYouGet = () => {
  return (
    <section className="relative py-20 md:py-28 bg-heading overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 pointer-events-none select-none">
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-[30rem] h-[30rem] rounded-full bg-secondary/8 blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-16 md:mb-20">
          <div className="inline-flex items-center gap-2 bg-primary/20 text-secondary px-4 py-1.5 rounded-full text-sm font-semibold mb-6 tracking-wide">
            <Sparkles className="h-4 w-4" />
            More Than Just a Product
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold !text-white mb-5 leading-tight max-w-3xl mx-auto">
            What You Get{" "}
            <span className="text-secondary">With Our Devices</span>
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto text-lg">
            We don't just sell equipment — we invest in your success at every
            stage. Here's what sets us apart.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6 md:gap-8 max-w-5xl mx-auto">
          {stages.map((stage, i) => (
            <div
              key={stage.label}
              className={`relative group ${i === 1 ? "md:-mx-3 md:-my-2 z-10" : ""}`}
            >
              <div className="absolute -inset-px rounded-2xl bg-gradient-to-b from-secondary/30 via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div
                className={`relative rounded-2xl bg-white/[0.04] backdrop-blur-sm border border-white/[0.08] p-7 md:p-8 h-full transition-all duration-500 group-hover:bg-white/[0.07] group-hover:border-white/[0.15] ${
                  i === 1
                    ? "shadow-[0_0_30px_rgba(33,185,242,0.15)] border-secondary/20"
                    : "shadow-[0_0_20px_rgba(33,185,242,0.08)] border-secondary/10"
                }`}
              >
                <span className="inline-block text-xs font-bold tracking-[0.2em] uppercase text-secondary mb-5">
                  {stage.label}
                </span>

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
      </div>
    </section>
  );
};

export default WhatYouGet;
