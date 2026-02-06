import { MapPin, Phone, Mail } from "lucide-react";
import buildingImg from "@/assets/contact-building.jpg";

const contactCards = [
  {
    icon: MapPin,
    label: "Our Office",
    lines: ["Sector-21, Rohini,", "New Delhi, India"],
  },
  {
    icon: Phone,
    label: "Phone",
    lines: [
      { text: "+91 9354797576", href: "tel:+919354797576" },
      { text: "+91 9811567982", href: "tel:+919811567982" },
    ],
  },
  {
    icon: Mail,
    label: "Email Us",
    lines: [
      { text: "query@sunmedisys.com", href: "mailto:query@sunmedisys.com" },
    ],
  },
];

const GetInTouch = () => {
  return (
    <section className="py-12 md:py-16 bg-muted">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto space-y-10">
          {/* Top: Text + Image */}
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            {/* Left Content */}
            <div className="space-y-6">
              <div>
                <div className="inline-flex items-center gap-2 bg-secondary/10 px-4 py-2 rounded-full mb-6">
                  <span className="w-2 h-2 rounded-full bg-secondary" />
                  <span className="font-semibold text-secondary text-xs tracking-wide">
                    WE'D LOVE TO HEAR FROM YOU
                  </span>
                </div>
                <h1 className="text-4xl md:text-5xl font-extrabold leading-[1.1] text-heading mb-4">
                  Get in Touch
                </h1>
                <p className="text-lg text-muted-foreground leading-relaxed max-w-lg">
                  Partner with excellence. Reach out to our team for custom medical
                  device manufacturing, B2B inquiries, and global supply
                  opportunities.
                </p>
              </div>
            </div>

            {/* Right Content - Building Image */}
            <div className="relative">
              <div className="rounded-3xl overflow-hidden shadow-lg">
                <img
                  src={buildingImg}
                  alt="Sun Medisys headquarters in New Delhi, India"
                  className="w-full h-[280px] md:h-[320px] object-cover"
                />
              </div>
            </div>
          </div>

          {/* Bottom: Horizontal Contact Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {contactCards.map((card, index) => (
              <div
                key={index}
                className="flex flex-col items-center text-center p-6 rounded-xl bg-background border border-border/50 shadow-sm"
              >
                <div className="w-11 h-11 rounded-lg bg-primary/10 flex items-center justify-center mb-3">
                  <card.icon className="w-5 h-5 text-primary" />
                </div>
                <p className="font-semibold text-heading mb-2">{card.label}</p>
                <div className="space-y-0.5">
                  {card.lines.map((line, i) =>
                    typeof line === "string" ? (
                      <p key={i} className="text-sm text-muted-foreground">
                        {line}
                      </p>
                    ) : (
                      <a
                        key={i}
                        href={line.href}
                        className="block text-sm text-muted-foreground hover:text-primary transition-colors"
                      >
                        {line.text}
                      </a>
                    )
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default GetInTouch;
