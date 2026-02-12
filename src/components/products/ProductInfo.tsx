import { Phone, Download, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import SeriesBadge from "./SeriesBadge";
import whatsappIcon from "@/assets/icons/whatsapp.svg";
import type { Product } from "@/data/products";

interface ProductInfoProps {
  product: Product;
}

const ProductInfo = ({ product }: ProductInfoProps) => {
  const whatsappUrl = `https://wa.me/919811567982?text=${encodeURIComponent(
    `Hi, I'm interested in the ${product.name}. Could you share more details?`
  )}`;

  return (
    <div className="flex flex-col gap-5 py-2">
      {/* Series Badge */}
      <SeriesBadge seriesId={product.seriesId} />

      {/* Name */}
      <div>
        <h1 className="text-3xl md:text-4xl font-bold text-heading">{product.name}</h1>
        {product.fullName && (
          <p className="text-muted-foreground mt-1">{product.fullName}</p>
        )}
      </div>

      {/* Therapy Type */}
      {product.therapyType && (
        <span className="inline-flex self-start items-center rounded-full bg-accent px-3 py-1 text-sm font-medium text-accent-foreground">
          {product.therapyType}
        </span>
      )}

      {/* Certifications */}
      {product.certifications && product.certifications.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {product.certifications.map((cert) => (
            <span
              key={cert}
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted px-3 py-1 text-xs font-medium text-muted-foreground"
            >
              <ShieldCheck className="h-3.5 w-3.5 text-primary" />
              {cert}
            </span>
          ))}
        </div>
      )}

      {/* Model Number */}
      {product.modelNumber && (
        <p className="text-sm text-muted-foreground">
          Model: <span className="font-medium text-foreground">{product.modelNumber}</span>
        </p>
      )}

      {/* Description */}
      <p className="text-muted-foreground leading-relaxed">{product.description}</p>

      {/* CTAs */}
      <div className="flex flex-wrap gap-3 pt-2">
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
          <Button asChild variant="outline" className="rounded-full">
            <a href={product.brochureUrl} download>
              <Download className="mr-2 h-4 w-4" />
              Brochure
            </a>
          </Button>
        )}
      </div>
    </div>
  );
};

export default ProductInfo;
