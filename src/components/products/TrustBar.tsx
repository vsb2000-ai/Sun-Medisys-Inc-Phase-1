import { Globe, ShieldCheck, Headphones } from "lucide-react";

const trustItems = [
  { icon: Globe, label: "Worldwide Shipping" },
  { icon: ShieldCheck, label: "2 Years Guarantee" },
  { icon: Headphones, label: "Customer Support" },
];

const TrustBar = () => (
  <section className="bg-muted border-b border-border">
    <div className="container mx-auto px-4 py-5">
      <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
        {trustItems.map((item) => (
          <div key={item.label} className="flex items-center gap-2 text-muted-foreground">
            <item.icon className="h-5 w-5" />
            <span className="text-sm font-medium">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default TrustBar;
