import logoImg from "@/assets/logo.png";
import whatsappIcon from "@/assets/icons/whatsapp.svg";
import indiamartIcon from "@/assets/icons/indiamart.png";
import googleMapsIcon from "@/assets/icons/google-maps.png";

const Footer = () => {
  const productLinks = [
    "UltraPro100: Ultrasound",
    "SuperPro Series",
    "UltraTECAR",
    "CombiPro3000",
    "TheraBeam Pro",
  ];

  const resourceLinks = [
    "Product Manuals",
    "Product Marketing Materials",
    "Become a Distributor",
  ];

  const companyLinks = [
    "About Us",
    "Contact us",
    "Inquiry Form",
    "Blog",
  ];

  const socialLinks = [
    { icon: whatsappIcon, href: "https://wa.me/919811567982", label: "WhatsApp" },
    { icon: indiamartIcon, href: "https://www.indiamart.com", label: "IndiaMart" },
    { icon: googleMapsIcon, href: "https://maps.google.com", label: "Google Maps" },
  ];

  return (
    <footer id="contact" className="bg-background text-foreground">
      <div className="container mx-auto px-4 py-12 md:py-16">
        {/* Main Footer Grid */}
        <div className="flex flex-col sm:flex-row flex-wrap lg:flex-nowrap gap-8 lg:gap-0 lg:justify-between mb-12">
          {/* Company Info */}
          <div className="max-w-xs shrink-0">
            <div className="flex items-center gap-2 mb-5">
              <img src={logoImg} alt="Sun Medisys logo" className="h-9 w-auto" />
              <span className="font-bold text-xl text-heading">Sun Medisys Inc</span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6 max-w-xs">
              Looking to upgrade your clinic? Fill out the form
              and our sales team will get back to you within 24
              hours with a personalized proposal
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-9 w-9 rounded-full flex items-center justify-center hover:opacity-80 transition-opacity"
                  aria-label={social.label}
                >
                  <img
                    src={social.icon}
                    alt={social.label}
                    className="h-7 w-7 object-contain"
                  />
                </a>
              ))}
            </div>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-semibold text-heading mb-4">Products</h4>
            <ul className="space-y-3">
              {productLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold text-heading mb-4">Resources</h4>
            <ul className="space-y-3">
              {resourceLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-heading mb-4">Company</h4>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Sun Medisys Inc. All rights reserved
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Sitemap
            </a>
            <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
