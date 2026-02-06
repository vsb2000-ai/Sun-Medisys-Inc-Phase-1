import { MapPin, Phone, Mail } from "lucide-react";
import buildingImg from "@/assets/contact-building.jpg";

const contactDetails = [
  {
    icon: MapPin,
    label: "Visit Us",
    value: "Sector-21, Rohini, New Delhi, India",
  },
  {
    icon: Phone,
    label: "Call Us",
    values: [
      { text: "+91 9354797576", href: "tel:+919354797576" },
      { text: "+91 9811567982", href: "tel:+919811567982" },
    ],
  },
  {
    icon: Mail,
    label: "Email Us",
    value: "query@sunmedisys.com",
    href: "mailto:query@sunmedisys.com",
  },
];

const GetInTouch = () => {
  return (
    <section className="py-16 md:py-24 bg-muted">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          {/* Left Content */}
          <div className="space-y-8">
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

            <div className="space-y-6">
              {contactDetails.map((item, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 p-4 rounded-xl bg-background border border-border/50 shadow-sm"
                >
                  <div className="w-11 h-11 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-1">
                      {item.label}
                    </p>
                    {"values" in item ? (
                      <div className="space-y-1">
                        {item.values.map((v) => (
                          <a
                            key={v.text}
                            href={v.href}
                            className="block font-semibold text-heading hover:text-primary transition-colors"
                          >
                            {v.text}
                          </a>
                        ))}
                      </div>
                    ) : item.href ? (
                      <a
                        href={item.href}
                        className="font-semibold text-heading hover:text-primary transition-colors"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="font-semibold text-heading">{item.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Content - Building Image */}
          <div className="relative">
            <div className="rounded-3xl overflow-hidden shadow-lg">
              <img
                src={buildingImg}
                alt="Sun Medisys headquarters in New Delhi, India"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GetInTouch;
