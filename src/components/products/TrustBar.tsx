import { Globe, ShieldCheck, Headphones } from "lucide-react";

const trustItems = [
  {
    icon: Globe,
    label: "Free Shipping Worldwide",
    description: "Reliable delivery to clinics and hospitals across the globe",
  },
  {
    icon: ShieldCheck,
    label: "2 Years Guarantee",
    description: "Complete peace of mind with our extended warranty coverage",
  },
  {
    icon: Headphones,
    label: "Customer Support 24/7",
    description: "Dedicated technical assistance whenever you need it most",
  },
];

const TrustBar = () => (
  <section className="bg-background border-b border-border">
    <div className="container mx-auto px-4 py-14">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
        {trustItems.map((item) => (
          <div key={item.label} className="flex flex-col items-center text-center gap-3">
            <item.icon className="h-10 w-10 text-muted-foreground/60" strokeWidth={1.2} />
            <h3 className="text-base font-semibold text-heading italic">{item.label}</h3>
            <p className="text-sm text-muted-foreground max-w-[260px]">{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default TrustBar;
