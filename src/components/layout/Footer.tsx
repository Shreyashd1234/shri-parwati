import { Link } from "react-router-dom";
import { Phone, MapPin, Mail } from "lucide-react";

const Footer = () => (
  <footer className="bg-primary text-primary-foreground">
    <div className="container mx-auto px-4 section-padding">
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Brand */}
        <div>
          <h3 className="font-display text-xl font-bold mb-1">Shri Parvati</h3>
          <p className="text-xs uppercase tracking-[0.2em] text-accent mb-4">Construction Co.</p>
          <p className="text-sm opacity-80 leading-relaxed mb-4">
            Building trust, homes, and better spaces in Belagavi. Quality construction with local expertise and genuine service.
          </p>
          <p className="text-xs opacity-60 font-display">ಶ್ರೀ ಪಾರ್ವತಿ ಕನ್ಸ್ಟ್ರಕ್ಷನ್ ಕೋ.</p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-semibold text-sm uppercase tracking-wider mb-4">Quick Links</h4>
          <ul className="space-y-2">
            {[
              { label: "Home", to: "/" },
              { label: "About Us", to: "/about" },
              { label: "Projects", to: "/projects" },
              { label: "Testimonials", to: "/testimonials" },
              { label: "Contact Us", to: "/contact" },
            ].map(link => (
              <li key={link.to}>
                <Link to={link.to} className="text-sm opacity-80 hover:opacity-100 hover:text-accent transition-colors">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="font-semibold text-sm uppercase tracking-wider mb-4">Services</h4>
          <ul className="space-y-2">
            {["Residential Construction", "Commercial Development", "Apartment Projects", "Joint Development", "Property Consultation"].map(s => (
              <li key={s}>
                <Link to="/services" className="text-sm opacity-80 hover:opacity-100 hover:text-accent transition-colors">
                  {s}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-semibold text-sm uppercase tracking-wider mb-4">Contact</h4>
          <ul className="space-y-4">
            <li className="flex gap-3 text-sm">
              <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-accent" />
              <span className="opacity-80">2884/1A/1, First Floor, Khade Bazaar, Opp. Mangaldeep, Belagavi, Karnataka 590001</span>
            </li>
            <li>
              <a href="tel:+917411862552" className="flex gap-3 text-sm opacity-80 hover:opacity-100 hover:text-accent transition-colors">
                <Phone className="w-4 h-4 shrink-0" />
                +91 74118 62552
              </a>
            </li>
            <li>
              <a href="mailto:info@shriparvati.com" className="flex gap-3 text-sm opacity-80 hover:opacity-100 hover:text-accent transition-colors">
                <Mail className="w-4 h-4 shrink-0" />
                info@shriparvati.com
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>

    <div className="border-t border-primary-foreground/10">
      <div className="container mx-auto px-4 py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs opacity-60">
        <p>© {new Date().getFullYear()} Shri Parvati Construction Co. All rights reserved.</p>
        <p>Builders in Belagavi, Karnataka</p>
      </div>
    </div>
  </footer>
);

export default Footer;
