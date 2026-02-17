import { useState, useRef, useEffect } from "react";
import { Menu, X, ChevronDown, User, MessageCircle, Facebook, MapPin, Wrench } from "lucide-react";

const navItems = [
  {
    label: "Phone Repairs",
    href: "#services",
    dropdown: [
      { label: "Screen Replacement", href: "#" },
      { label: "Battery Replacement", href: "#" },
      { label: "Charging Port Repair", href: "#" },
      { label: "Water Damage Repair", href: "#" },
    ],
  },
  {
    label: "Tech Services",
    href: "#services",
    dropdown: [
      { label: "Laptop Repairs", href: "#" },
      { label: "Data Recovery", href: "#" },
      { label: "Hardware Upgrades", href: "#" },
      { label: "Virus Removal", href: "#" },
    ],
  },
  {
    label: "Software Services",
    href: "#services",
    dropdown: [
      { label: "OS Installation", href: "#" },
      { label: "Software Setup", href: "#" },
      { label: "Cloud Backup", href: "#" },
    ],
  },
  {
    label: "Internet Setup",
    href: "#services",
    dropdown: [
      { label: "WiFi Installation", href: "#" },
      { label: "Network Troubleshooting", href: "#" },
      { label: "Router Configuration", href: "#" },
    ],
  },
  {
    label: "Training",
    href: "#training",
    dropdown: [
      { label: "Digital Literacy", href: "#" },
      { label: "Smartphone Skills", href: "#" },
      { label: "Computer Basics", href: "#" },
    ],
  },
];

const DropdownMenu = ({
  items,
  isOpen,
}: {
  items: { label: string; href: string }[];
  isOpen: boolean;
}) => {
  if (!isOpen) return null;
  return (
    <div className="absolute top-full left-0 mt-1 w-56 bg-card border border-border rounded-xl shadow-xl z-50 py-2 animate-in fade-in slide-in-from-top-2 duration-200">
      {items.map((item) => (
        <a
          key={item.label}
          href={item.href}
          className="block px-4 py-2.5 text-sm text-foreground/80 hover:text-primary hover:bg-secondary transition-colors"
        >
          {item.label}
        </a>
      ))}
    </div>
  );
};

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <>
      {/* Top utility bar */}
      <div className="bg-foreground text-background text-xs py-1.5 hidden lg:block">
        <div className="section-container flex items-center justify-between">
          <div className="flex items-center gap-4">
            <a href="#" className="flex items-center gap-1 hover:text-accent transition-colors">
              <MapPin size={12} />
              <span>Find a Location</span>
            </a>
            <span className="text-background/40">|</span>
            <span className="text-background/70">📞 +233 XX XXX XXXX</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-accent transition-colors flex items-center gap-1" aria-label="WhatsApp">
              <MessageCircle size={14} />
              <span>WhatsApp</span>
            </a>
            <a href="#" className="hover:text-accent transition-colors flex items-center gap-1" aria-label="Facebook">
              <Facebook size={14} />
              <span>Facebook</span>
            </a>
            <a href="#" className="hover:text-accent transition-colors flex items-center gap-1" aria-label="Account">
              <User size={14} />
              <span>My Account</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main header */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-md border-b border-border shadow-sm">
        <div className="section-container flex items-center justify-between h-16 lg:h-[72px]">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2.5 shrink-0">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center shadow-md">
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
          <nav ref={navRef} className="hidden lg:flex items-center gap-0.5">
            {navItems.map((item) => (
              <div key={item.label} className="relative">
                <button
                  className="px-3 py-2 text-sm font-medium text-foreground/80 hover:text-primary transition-colors rounded-lg hover:bg-secondary flex items-center gap-1"
                  onMouseEnter={() => setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                  onClick={() => setOpenDropdown(openDropdown === item.label ? null : item.label)}
                >
                  {item.label}
                  <ChevronDown
                    size={14}
                    className={`opacity-60 transition-transform duration-200 ${openDropdown === item.label ? "rotate-180" : ""}`}
                  />
                </button>
                <div
                  onMouseEnter={() => setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <DropdownMenu items={item.dropdown} isOpen={openDropdown === item.label} />
                </div>
              </div>
            ))}
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden lg:flex items-center gap-3">
            <a href="#" className="btn-outline-primary text-sm py-2 px-5 flex items-center gap-1.5">
              <MapPin size={15} />
              Find Your Location
            </a>
            <a href="#" className="btn-accent text-sm py-2 px-5 flex items-center gap-1.5">
              <Wrench size={15} />
              Book a Repair
            </a>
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
          <div className="lg:hidden bg-background border-t border-border max-h-[80vh] overflow-y-auto">
            <nav className="section-container py-4 flex flex-col gap-1">
              {navItems.map((item) => (
                <div key={item.label}>
                  <button
                    className="w-full flex items-center justify-between px-3 py-3 text-sm font-medium text-foreground/80 hover:text-primary hover:bg-secondary rounded-lg transition-colors"
                    onClick={() => setMobileExpanded(mobileExpanded === item.label ? null : item.label)}
                  >
                    {item.label}
                    <ChevronDown
                      size={16}
                      className={`opacity-60 transition-transform duration-200 ${mobileExpanded === item.label ? "rotate-180" : ""}`}
                    />
                  </button>
                  {mobileExpanded === item.label && (
                    <div className="pl-4 pb-2 flex flex-col gap-0.5">
                      {item.dropdown.map((sub) => (
                        <a
                          key={sub.label}
                          href={sub.href}
                          className="px-3 py-2 text-sm text-muted-foreground hover:text-primary hover:bg-secondary rounded-lg transition-colors"
                          onClick={() => setMobileOpen(false)}
                        >
                          {sub.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              {/* Mobile social links */}
              <div className="flex items-center gap-4 px-3 py-3 border-t border-border mt-2">
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors" aria-label="WhatsApp">
                  <MessageCircle size={20} />
                </a>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors" aria-label="Facebook">
                  <Facebook size={20} />
                </a>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors" aria-label="Account">
                  <User size={20} />
                </a>
              </div>

              <div className="flex flex-col gap-2 pt-2 border-t border-border">
                <a href="#" className="btn-outline-primary text-sm text-center flex items-center justify-center gap-1.5">
                  <MapPin size={15} />
                  Find Your Location
                </a>
                <a href="#" className="btn-accent text-sm text-center flex items-center justify-center gap-1.5">
                  <Wrench size={15} />
                  Book a Repair
                </a>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
};

export default Header;
