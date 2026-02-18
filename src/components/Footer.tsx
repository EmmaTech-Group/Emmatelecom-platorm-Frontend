import { MessageCircle, Phone, MapPin, Facebook, Instagram, Twitter, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const quickLinks = [
  { label: "Phone Repairs", href: "/phone-repairs" },
  { label: "Laptop & Tech Repairs", href: "/tech-services" },
  { label: "Software Services", href: "/tech-services" },
  { label: "Internet Setup", href: "/tech-services" },
  { label: "Training Programs", href: "/training" },
];

const companyLinks = [
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Find Location", href: "/location" },
  { label: "Book a Repair", href: "/book-repair" },
  { label: "Privacy Policy", href: "#" },
];

const Footer = () => {
  return (
    <footer className="bg-foreground text-white">
      {/* CTA strip */}
      <div className="border-b border-white/10">
        <div className="section-container py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="font-heading font-bold text-xl sm:text-2xl text-white">
              Ready to get your device fixed?
            </h3>
            <p className="text-white/55 text-sm mt-1">Walk in or book online — same-day service available.</p>
          </div>
          <div className="flex gap-3 shrink-0">
            <a href="https://wa.me/237600000000" target="_blank" rel="noreferrer"
              className="flex items-center gap-2 bg-[#25D366] hover:bg-[#25D366]/90 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-all font-button">
              <MessageCircle size={15} />
              WhatsApp Us
            </a>
            <Link to="/book-repair" className="btn-accent text-sm py-2.5 px-5 flex items-center gap-2">
              Book a Repair <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="section-container py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center shadow-md">
                <svg width="20" height="20" viewBox="0 0 28 28" fill="none" className="text-white">
                  <circle cx="14" cy="14" r="4" stroke="currentColor" strokeWidth="2" />
                  <line x1="14" y1="2" x2="14" y2="8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  <line x1="14" y1="20" x2="14" y2="26" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  <line x1="2" y1="14" x2="8" y2="14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  <line x1="20" y1="14" x2="26" y2="14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  <path d="M19 9a7 7 0 0 1 0 10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" fill="none" />
                  <path d="M22 6a11 11 0 0 1 0 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none" opacity="0.55" />
                </svg>
              </div>
              <div>
                <span className="font-heading font-extrabold text-lg text-white">Emma</span>
                <span className="font-heading font-extrabold text-lg text-primary ml-1">Telecom</span>
              </div>
            </div>
            <p className="text-white/50 text-sm leading-relaxed mb-5">
              Your trusted partner for tech repairs, internet solutions, and digital skills training across Cameroon.
            </p>
            <div className="flex gap-3">
              {[
                { icon: Facebook, href: "#", label: "Facebook" },
                { icon: Instagram, href: "#", label: "Instagram" },
                { icon: Twitter, href: "#", label: "Twitter" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  className="w-9 h-9 rounded-full bg-white/8 hover:bg-primary transition-colors flex items-center justify-center"
                  aria-label={label}
                >
                  <Icon size={16} className="text-white/70 hover:text-white" />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading font-bold text-sm uppercase tracking-wider mb-5 text-white/60">
              Services
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.href} className="text-white/50 hover:text-primary text-sm transition-colors flex items-center gap-1.5 group">
                    <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity -ml-3 group-hover:ml-0" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-heading font-bold text-sm uppercase tracking-wider mb-5 text-white/60">
              Company
            </h4>
            <ul className="space-y-2.5">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.href} className="text-white/50 hover:text-primary text-sm transition-colors flex items-center gap-1.5 group">
                    <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity -ml-3 group-hover:ml-0" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-bold text-sm uppercase tracking-wider mb-5 text-white/60">
              Contact Us
            </h4>
            <ul className="space-y-4">
              <li>
                <a
                  href="https://wa.me/237600000000"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 text-sm text-white/55 hover:text-white transition-colors group"
                >
                  <div className="w-8 h-8 rounded-lg bg-[#25D366]/20 flex items-center justify-center shrink-0 group-hover:bg-[#25D366]/40 transition-colors">
                    <MessageCircle size={15} className="text-[#25D366]" />
                  </div>
                  WhatsApp: +237 600 000 000
                </a>
              </li>
              <li>
                <a
                  href="tel:+237200000000"
                  className="flex items-center gap-3 text-sm text-white/55 hover:text-white transition-colors group"
                >
                  <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center shrink-0 group-hover:bg-primary/40 transition-colors">
                    <Phone size={15} className="text-primary" />
                  </div>
                  +237 200 000 000
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-white/55">
                <div className="w-8 h-8 rounded-lg bg-accent/20 flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin size={15} className="text-accent" />
                </div>
                Douala, Cameroon
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/30 text-xs">
            © {new Date().getFullYear()} Emma Telecom. All rights reserved.
          </p>
          <div className="flex gap-4 text-xs text-white/30">
            <a href="#" className="hover:text-white/60 transition-colors">Terms</a>
            <a href="#" className="hover:text-white/60 transition-colors">Privacy</a>
            <a href="#" className="hover:text-white/60 transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
