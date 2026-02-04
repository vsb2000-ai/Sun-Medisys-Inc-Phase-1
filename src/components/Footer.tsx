import { Facebook, Twitter, Linkedin, Instagram } from "lucide-react";

const Footer = () => {
  const productLinks = [
    "Therapy Equipments",
    "IFT Machines",
    "LASER Equipment",
    "Wax TENS + MS Therapy",
    "Exercise + Rehab Therapy",
    "Others + Misc.",
  ];

  const searchingLinks = [
    "Ultrasound Therapy",
    "Short Wave",
    "Muscle Stimulators",
    "Traction Equipment",
    "Exercise Equipment",
    "Others and Others",
  ];

  const companyLinks = [
    { name: "About Us", href: "#about" },
    { name: "Contact Us", href: "#contact" },
    { name: "Inquiry Form", href: "#inquiry" },
    { name: "Jobs", href: "#" },
  ];

  const socialLinks = [
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Instagram, href: "#", label: "Instagram" },
  ];

  return (
    <footer id="contact" className="bg-heading text-white">
      <div className="container mx-auto px-4 py-14 md:py-20">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12 mb-12">
          {/* Company Info */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-5">
              <div className="grid grid-cols-2 gap-0.5">
                <div className="h-2 w-2 bg-white rounded-sm"></div>
                <div className="h-2 w-2 bg-white rounded-sm"></div>
                <div className="h-2 w-2 bg-white rounded-sm"></div>
                <div className="h-2 w-2 bg-white rounded-sm"></div>
              </div>
              <span className="font-bold text-lg">Sun Medisys Inc</span>
            </div>
            <p className="text-white/60 text-sm mb-5 max-w-xs leading-relaxed">
              Leading manufacturer of advanced physiotherapy equipment. 
              Empowering healthcare professionals with innovative 
              rehab technology.
            </p>
            
            {/* Social Icons */}
            <div className="flex gap-3">
              {socialLinks.map((social) => {
                const IconComponent = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    className="h-9 w-9 rounded-lg bg-white/10 flex items-center justify-center hover:bg-primary transition-colors"
                    aria-label={social.label}
                  >
                    <IconComponent className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-semibold mb-5">Products</h4>
            <ul className="space-y-3">
              {productLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-sm text-white/60 hover:text-white transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Searching */}
          <div>
            <h4 className="font-semibold mb-5">Searching</h4>
            <ul className="space-y-3">
              {searchingLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-sm text-white/60 hover:text-white transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold mb-5">Company</h4>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-white/60 hover:text-white transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-white/50">
            © {new Date().getFullYear()} Sun Medisys Inc. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-sm text-white/50 hover:text-white transition-colors">
              Sitemap
            </a>
            <a href="#" className="text-sm text-white/50 hover:text-white transition-colors">
              Privacy
            </a>
            <a href="#" className="text-sm text-white/50 hover:text-white transition-colors">
              Terms of Use
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
