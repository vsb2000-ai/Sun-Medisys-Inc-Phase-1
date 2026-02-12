import { Phone, Download, ShieldCheck, Shield, Clock, Zap, Sliders } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import whatsappIcon from "@/assets/icons/whatsapp.svg";
import type { Product } from "@/data/products";

interface ProductInfoProps {
  product: Product;
}

const ProductInfo = ({ product }: ProductInfoProps) => {
  const whatsappUrl = `https://wa.me/919811567982?text=${encodeURIComponent(
    `Hi, I'm interested in the ${product.name}. Could you share more details?`
  )}`;

  // Default feature icons (can be customized per product later)
  const defaultFeatures = [
    { icon: Shield, label: "Durable Build", description: "Quick-start programs for immediate therapy" },
    { icon: Clock, label: "Fast Setup", description: "Quick-start programs for immediate therapy" },
    { icon: ShieldCheck, label: "Clinical Reliability", description: "Quick-start programs for immediate therapy" },
    { icon: Sliders, label: "Accurate Control", description: "Quick-start programs for immediate therapy" },
  ];

  const features = product.features || defaultFeatures;

  return (
    <div className="flex flex-col gap-6 py-2">
      {/* Top Meta Row: Therapy Type + Model */}
      <div className="flex flex-wrap items-center gap-4 pb-2 border-b border-border">
        {product.therapyType && (
          <span className="inline-flex items-center gap-2 text-sm font-medium text-primary">
            <span className="w-2 h-2 rounded-full bg-primary"></span>
            {product.therapyType}
          </span>
        )}
        {product.modelNumber && (
          <span className="text-sm text-muted-foreground">
            Model Num: {product.modelNumber}
          </span>
        )}
      </div>

      {/* Name */}
      <div>
        <h1 className="text-3xl md:text-4xl font-bold text-heading mb-2">{product.name}</h1>
        {product.fullName && (
          <p className="text-primary font-medium text-base">{product.fullName}</p>
        )}
      </div>

      {/* Certifications */}
      {product.certifications && product.certifications.length > 0 && (
        <div className="flex flex-wrap gap-3">
          {product.certifications.map((cert) => (
            <span
              key={cert}
              className="inline-flex items-center gap-1.5 text-sm text-muted-foreground"
            >
              <ShieldCheck className="h-4 w-4 text-muted-foreground" />
              {cert}
            </span>
          ))}
        </div>
      )}

      {/* Description */}
      <p className="text-muted-foreground text-base leading-relaxed line-clamp-4">{product.description}</p>

      {/* Features Grid */}
      <div className="grid grid-cols-2 gap-4 py-4">
        {features.map((feature) => {
          const IconComponent = feature.icon;
          return (
            <div key={feature.label} className="flex flex-col gap-2">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <IconComponent className="h-4 w-4 text-primary" strokeWidth={2} />
                </div>
                <span className="font-semibold text-heading text-sm">{feature.label}</span>
              </div>
              <p className="text-xs text-muted-foreground ml-11">{feature.description}</p>
            </div>
          );
        })}
      </div>

      {/* CTAs */}
      <div className="flex flex-wrap gap-3 pt-4">
        <Button asChild className="rounded-full">
          <Link to="/contact#inquiry">
            <Phone className="mr-2 h-4 w-4" />
            Contact Sales
          </Link>
        </Button>

        <Button asChild variant="outline" className="rounded-full">
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
            <img src={whatsappIcon} alt="WhatsApp" className="mr-2 h-4 w-4" />
            WhatsApp
          </a>
        </Button>

        {product.brochureUrl && (
          <Button asChild variant="ghost" className="rounded-full">
            <a href={product.brochureUrl} download>
              <Download className="h-4 w-4" />
            </a>
          </Button>
        )}
      </div>
    </div>
  );
};

export default ProductInfo;
