import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Phone, Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Projects", to: "/projects" },
  { label: "Services", to: "/services" },
  { label: "Testimonials", to: "/testimonials" },
  { label: "Contact", to: "/contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-card/95 backdrop-blur-md shadow-md" : "bg-transparent"}`}>
      <div className="container mx-auto flex items-center justify-between h-16 md:h-20 px-4">
        {/* Logo */}
        <Link to="/" className="flex flex-col leading-tight">
          <span className={`font-display font-bold text-lg tracking-tight transition-colors ${scrolled ? "text-primary" : "text-primary-foreground"}`}>
            Shri Parvati
          </span>
          <span className={`text-[10px] uppercase tracking-[0.2em] font-medium transition-colors ${scrolled ? "text-accent" : "text-accent"}`}>
            Construction Co.
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map(link => (
            <Link
              key={link.to}
              to={link.to}
              className={`text-sm font-medium transition-colors duration-200 hover:text-accent ${
                pathname === link.to
                  ? "text-accent"
                  : scrolled ? "text-foreground" : "text-primary-foreground"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden lg:flex items-center gap-4">
          <a href="tel:+917411862552" className="flex items-center gap-2 bg-accent text-accent-foreground px-4 py-2 rounded-md text-sm font-semibold hover:brightness-110 active:scale-[0.97] transition-all">
            <Phone className="w-4 h-4" />
            +91 74118 62552
          </a>
        </div>

        {/* Mobile toggle */}
        <button onClick={() => setOpen(!open)} className="lg:hidden p-2" aria-label="Toggle menu">
          {open
            ? <X className={`w-6 h-6 ${scrolled ? "text-foreground" : "text-primary-foreground"}`} />
            : <Menu className={`w-6 h-6 ${scrolled ? "text-foreground" : "text-primary-foreground"}`} />
          }
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden bg-card border-t border-border shadow-lg">
          <nav className="container mx-auto px-4 py-6 flex flex-col gap-4">
            {navLinks.map(link => (
              <Link
                key={link.to}
                to={link.to}
                className={`text-sm font-medium py-2 transition-colors ${pathname === link.to ? "text-accent" : "text-foreground"}`}
              >
                {link.label}
              </Link>
            ))}
            <a href="tel:+917411862552" className="flex items-center gap-2 bg-accent text-accent-foreground px-4 py-3 rounded-md text-sm font-semibold justify-center mt-2">
              <Phone className="w-4 h-4" />
              +91 74118 62552
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
