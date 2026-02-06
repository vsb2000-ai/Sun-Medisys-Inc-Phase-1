import { ExternalLink } from "lucide-react";
import whatsappIcon from "@/assets/icons/whatsapp.svg";
import indiamartIcon from "@/assets/icons/indiamart.png";

const platforms = [
  {
    name: "WhatsApp",
    description: "Chat with us instantly for quick queries and support",
    icon: whatsappIcon,
    href: "https://wa.me/919811567982",
    color: "bg-[hsl(142,70%,95%)]",
  },
  {
    name: "IndiaMart",
    description: "Browse our complete product catalog and request quotes",
    icon: indiamartIcon,
    href: "https://www.indiamart.com",
    color: "bg-[hsl(218,80%,95%)]",
  },
  {
    name: "LinkedIn",
    description: "Follow us for industry updates and company news",
    iconEmoji: "in",
    href: "https://www.linkedin.com",
    color: "bg-[hsl(210,80%,95%)]",
  },
  {
    name: "YouTube",
    description: "Watch product demos, tutorials, and testimonials",
    iconEmoji: "▶",
    href: "https://www.youtube.com",
    color: "bg-[hsl(0,80%,95%)]",
  },
  {
    name: "Facebook",
    description: "Join our community and stay updated with latest launches",
    iconEmoji: "f",
    href: "https://www.facebook.com",
    color: "bg-[hsl(220,80%,95%)]",
  },
];

const ConnectAndDiscover = () => {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-heading mb-4">
            Connect & Discover
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Find us on your favorite platforms. Follow, connect, and stay updated
            with the latest from Sun Medisys.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5 max-w-6xl mx-auto">
          {platforms.map((platform) => (
            <a
              key={platform.name}
              href={platform.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center text-center p-6 rounded-2xl border border-border/50 bg-card shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div
                className={`w-16 h-16 rounded-2xl ${platform.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
              >
                {"icon" in platform && platform.icon ? (
                  <img
                    src={platform.icon}
                    alt={platform.name}
                    className="w-8 h-8 object-contain"
                  />
                ) : (
                  <span className="text-2xl font-bold text-heading">
                    {platform.iconEmoji}
                  </span>
                )}
              </div>
              <h3 className="font-semibold text-heading mb-2 flex items-center gap-1.5">
                {platform.name}
                <ExternalLink className="w-3.5 h-3.5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {platform.description}
              </p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ConnectAndDiscover;
