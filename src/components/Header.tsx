import { useState } from "react";
import { Menu, X, ChevronDown, User, MessageCircle, Facebook } from "lucide-react";

const navItems = [
  { label: "Phone Repairs", href: "#services" },
  { label: "Tech Services", href: "#services" },
  { label: "Software Services", href: "#services" },
  { label: "Internet Setup", href: "#services" },
  { label: "Training Programs", href: "#training" },
];

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-md border-b border-border">
      <div className="section-container flex items-center justify-between h-16 lg:h-20">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 shrink-0">
          <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" className="text-primary-foreground">
              <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2" />
              <path d="M12 2v4M12 18v4M2 12h4M18 12h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <path d="M16 8c2 2 2 6 0 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <path d="M19 5c4 4 4 10 0 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </div>
          <span className="font-heading font-bold text-lg lg:text-xl text-foreground">
            Emma <span className="text-primary">Telecom</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="px-3 py-2 text-sm font-medium text-foreground/80 hover:text-primary transition-colors rounded-lg hover:bg-secondary flex items-center gap-1"
            >
              {item.label}
              <ChevronDown size={14} className="opacity-50" />
            </a>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-3">
          <a href="#" className="text-muted-foreground hover:text-primary transition-colors" aria-label="WhatsApp">
            <MessageCircle size={20} />
          </a>
          <a href="#" className="text-muted-foreground hover:text-primary transition-colors" aria-label="Facebook">
            <Facebook size={20} />
          </a>
          <a href="#" className="text-muted-foreground hover:text-primary transition-colors" aria-label="Account">
            <User size={20} />
          </a>
          <a href="#" className="btn-outline-primary text-sm py-2 px-4">Find Your Location</a>
          <a href="#" className="btn-accent text-sm py-2 px-4">Book a Repair</a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden p-2 text-foreground"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-background border-t border-border">
          <nav className="section-container py-4 flex flex-col gap-2">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="px-3 py-3 text-sm font-medium text-foreground/80 hover:text-primary hover:bg-secondary rounded-lg transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <div className="flex flex-col gap-2 mt-4 pt-4 border-t border-border">
              <a href="#" className="btn-outline-primary text-sm text-center">Find Your Location</a>
              <a href="#" className="btn-accent text-sm text-center">Book a Repair</a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
