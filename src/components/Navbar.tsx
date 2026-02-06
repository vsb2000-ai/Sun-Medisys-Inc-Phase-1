import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo.png";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { name: "Home", href: "/" },
    { name: "Products", href: "/#products" },
    { name: "About Us", href: "/#about" },
    { name: "Contact Us", href: "/contact" },
  ];

  const isHashLink = (href: string) => href.includes("#");
  const isInternalRoute = (href: string) => !href.includes("#");

  const handleNavClick = (href: string) => {
    setIsMenuOpen(false);
    if (isHashLink(href)) {
      const [path, hash] = href.split("#");
      if (location.pathname === path || (path === "/" && location.pathname === "/")) {
        const el = document.getElementById(hash);
        el?.scrollIntoView({ behavior: "smooth" });
      } else {
        window.location.href = href;
      }
    }
  };

  const renderNavLink = (item: { name: string; href: string }, className: string) => {
    if (isInternalRoute(item.href)) {
      return (
        <Link
          key={item.name}
          to={item.href}
          className={className}
          onClick={() => setIsMenuOpen(false)}
        >
          {item.name}
        </Link>
      );
    }
    return (
      <a
        key={item.name}
        href={item.href}
        className={className}
        onClick={(e) => {
          e.preventDefault();
          handleNavClick(item.href);
        }}
      >
        {item.name}
      </a>
    );
  };

  return (
    <nav className="bg-background py-[10px]">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <img src={logo} alt="Sun Medisys Logo" className="h-8 w-auto" />
            <span className="font-bold text-xl text-heading">Sun Medisys</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) =>
              renderNavLink(
                item,
                "text-muted-foreground hover:text-heading transition-colors font-medium text-base"
              )
            )}
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Button asChild size="lg" className="rounded-full px-8">
              <Link to="/contact#inquiry">Inquiry Form</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <X className="h-6 w-6 text-heading" />
            ) : (
              <Menu className="h-6 w-6 text-heading" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-border">
            <div className="flex flex-col gap-4 pt-4">
              {navItems.map((item) =>
                renderNavLink(
                  item,
                  "text-muted-foreground hover:text-heading transition-colors font-medium"
                )
              )}
              <Button asChild size="lg" className="rounded-full px-8 w-fit">
                <Link to="/contact#inquiry" onClick={() => setIsMenuOpen(false)}>
                  Inquiry Form
                </Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};
export default Navbar;