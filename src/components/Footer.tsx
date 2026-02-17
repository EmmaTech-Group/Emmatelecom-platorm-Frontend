import { MessageCircle, Phone, MapPin, Facebook, Instagram, Twitter } from "lucide-react";

const quickLinks = [
  { label: "Phone Repairs", href: "#services" },
  { label: "Laptop Repairs", href: "#services" },
  { label: "Software Services", href: "#services" },
  { label: "Internet Setup", href: "#services" },
  { label: "Training Programs", href: "#training" },
];

const companyLinks = [
  { label: "About Us", href: "#" },
  { label: "Contact", href: "#" },
  { label: "Careers", href: "#" },
  { label: "Privacy Policy", href: "#" },
];

const Footer = () => {
  return (
    <footer className="bg-foreground text-primary-foreground">
      <div className="section-container py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-primary-foreground">
                  <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2" />
                  <path d="M12 2v4M12 18v4M2 12h4M18 12h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  <path d="M16 8c2 2 2 6 0 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
              <span className="font-heading font-bold text-lg">
                Emma <span className="text-primary">Telecom</span>
              </span>
            </div>
            <p className="text-primary-foreground/60 text-sm leading-relaxed">
              Your trusted partner for tech repairs, internet solutions, and digital skills training.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading font-semibold text-sm uppercase tracking-wider mb-4 text-primary-foreground/80">
              Services
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-primary-foreground/60 hover:text-primary text-sm transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-heading font-semibold text-sm uppercase tracking-wider mb-4 text-primary-foreground/80">
              Company
            </h4>
            <ul className="space-y-2">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-primary-foreground/60 hover:text-primary text-sm transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-semibold text-sm uppercase tracking-wider mb-4 text-primary-foreground/80">
              Contact Us
            </h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm text-primary-foreground/60">
                <MessageCircle size={16} className="text-accent shrink-0" />
                <span>WhatsApp: +237 6XX XXX XXX</span>
              </li>
              <li className="flex items-center gap-2 text-sm text-primary-foreground/60">
                <Phone size={16} className="text-accent shrink-0" />
                <span>+237 2XX XXX XXX</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-primary-foreground/60">
                <MapPin size={16} className="text-accent shrink-0 mt-0.5" />
                <span>Douala, Cameroon</span>
              </li>
            </ul>
            <div className="flex gap-3 mt-4">
              <a href="#" className="text-primary-foreground/40 hover:text-primary transition-colors" aria-label="Facebook">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-primary-foreground/40 hover:text-primary transition-colors" aria-label="Instagram">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-primary-foreground/40 hover:text-primary transition-colors" aria-label="Twitter">
                <Twitter size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 mt-10 pt-6 text-center">
          <p className="text-primary-foreground/40 text-xs">
            © {new Date().getFullYear()} Emma Telecom. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
