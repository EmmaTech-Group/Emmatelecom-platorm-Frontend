import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Menu, X, ChevronDown, User, MessageCircle, Facebook,
  MapPin, Wrench, Phone, Smartphone, Laptop,
  GraduationCap, BookOpen,
} from "lucide-react";

const navItems = [
  {
    label: "Phone Repairs",
    href: "/phone-repairs",
    icon: Smartphone,
    dropdown: [
      { label: "Screen Replacement", href: "/phone-repairs", desc: "Cracked or shattered screens" },
      { label: "Battery Replacement", href: "/phone-repairs", desc: "Restore full battery life" },
      { label: "Charging Port Repair", href: "/phone-repairs", desc: "Fix loose or broken ports" },
      { label: "Water Damage Repair", href: "/phone-repairs", desc: "Restore water-damaged devices" },
      { label: "Camera Repair", href: "/phone-repairs", desc: "Front & rear camera fixes" },
      { label: "Speaker & Mic Repair", href: "/phone-repairs", desc: "Audio restoration" },
    ],
  },
  {
    label: "Tech Services",
    href: "/tech-services",
    icon: Laptop,
    dropdown: [
      { label: "Laptop Repairs", href: "/tech-services", desc: "Hardware & screen repairs" },
      { label: "Data Recovery", href: "/tech-services", desc: "Rescue lost files & data" },
      { label: "Hardware Upgrades", href: "/tech-services", desc: "RAM, SSD, components" },
      { label: "Virus Removal", href: "/tech-services", desc: "Clean & protect your device" },
      { label: "Network Setup", href: "/tech-services", desc: "Wi-Fi & LAN configuration" },
      { label: "Software Installation", href: "/tech-services", desc: "OS & application setup" },
    ],
  },
  {
    label: "Training",
    href: "/training",
    icon: GraduationCap,
    dropdown: [
      { label: "Digital Literacy", href: "/training", desc: "Essential digital skills" },
      { label: "Smartphone Skills", href: "/training", desc: "Master your mobile device" },
      { label: "Computer Basics", href: "/training", desc: "Beginner-friendly computing" },
      { label: "Internet Safety", href: "/training", desc: "Browse securely online" },
    ],
  },
];

interface DropdownProps {
  items: { label: string; href: string; desc?: string }[];
  isOpen: boolean;
}

const MegaDropdown = ({ items, isOpen }: DropdownProps) => {
  return (
    <div
      className={`absolute top-full left-1/2 -translate-x-1/2 mt-0 w-80 bg-white border border-border rounded-2xl shadow-2xl z-[200] overflow-hidden transition-all duration-200 ${
        isOpen ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-2 pointer-events-none"
      }`}
      style={{ boxShadow: "0 20px 60px -10px rgba(0,0,0,0.18)" }}
    >
      <div className="p-2">
        {items.map((item) => (
          <Link
            key={item.label}
            to={item.href}
            className="flex flex-col px-4 py-3 rounded-xl hover:bg-secondary transition-colors group"
          >
            <span className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors font-button">
              {item.label}
            </span>
            {item.desc && (
              <span className="text-xs text-muted-foreground mt-0.5">{item.desc}</span>
            )}
          </Link>
        ))}
      </div>
    </div>
  );
};

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleMouseEnter = (label: string) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setOpenDropdown(label);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => setOpenDropdown(null), 120);
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  return (
    <div className="sticky top-0 z-[100]" ref={headerRef}>
      {/* ── Top utility bar ── */}
      <div className="bg-foreground text-primary-foreground/80 text-xs hidden lg:block">
        <div className="section-container flex items-center justify-between h-9">
          <div className="flex items-center gap-5">
            <a href="tel:+237600000000" className="flex items-center gap-1.5 hover:text-accent transition-colors">
              <Phone size={11} />
              +237 600 000 000
            </a>
            <span className="text-primary-foreground/20">|</span>
            <a href="#" className="flex items-center gap-1.5 hover:text-accent transition-colors">
              <MapPin size={11} />
              Find a Location
            </a>
          </div>
          <div className="flex items-center gap-5">
            <a
              href="https://wa.me/237600000000"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 hover:text-accent transition-colors"
              aria-label="WhatsApp"
            >
              <MessageCircle size={12} />
              WhatsApp
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 hover:text-accent transition-colors"
              aria-label="Facebook"
            >
              <Facebook size={12} />
              Facebook
            </a>
            <span className="text-primary-foreground/20">|</span>
            <a href="#" className="flex items-center gap-1.5 hover:text-accent transition-colors" aria-label="My Account">
              <User size={12} />
              My Account
            </a>
          </div>
        </div>
      </div>

      {/* ── Main header ── */}
      <header className="bg-background border-b border-border shadow-sm">
        <div className="section-container flex items-center justify-between h-[68px]">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 shrink-0 group">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center shadow-md group-hover:shadow-lg transition-shadow">
              <svg width="22" height="22" viewBox="0 0 28 28" fill="none" className="text-white">
                <circle cx="14" cy="14" r="4" stroke="currentColor" strokeWidth="2" />
                <line x1="14" y1="2" x2="14" y2="8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                <line x1="14" y1="20" x2="14" y2="26" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                <line x1="2" y1="14" x2="8" y2="14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                <line x1="20" y1="14" x2="26" y2="14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                <path d="M19 9a7 7 0 0 1 0 10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" fill="none" />
                <path d="M22 6a11 11 0 0 1 0 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none" opacity="0.55" />
              </svg>
            </div>
            <div className="leading-none">
              <span className="font-heading font-extrabold text-xl text-foreground tracking-tight">Emma</span>
              <span className="font-heading font-extrabold text-xl text-primary tracking-tight ml-1">Telecom</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => handleMouseEnter(item.label)}
                onMouseLeave={handleMouseLeave}
              >
                <button
                  className={`flex items-center gap-1.5 px-4 py-2 text-sm font-semibold rounded-lg transition-all duration-150 font-button ${
                    openDropdown === item.label
                      ? "text-primary bg-secondary"
                      : "text-foreground/75 hover:text-primary hover:bg-secondary"
                  }`}
                >
                  {item.label}
                  <ChevronDown
                    size={13}
                    className={`transition-transform duration-200 ${openDropdown === item.label ? "rotate-180 text-primary" : "opacity-50"}`}
                  />
                </button>

                <MegaDropdown items={item.dropdown} isOpen={openDropdown === item.label} />
              </div>
            ))}
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              to="/location"
              className="btn-outline-primary text-sm py-2 px-5 flex items-center gap-2 shrink-0"
            >
              <MapPin size={14} />
              Find Location
            </Link>
            <Link
              to="/book-repair"
              className="btn-accent text-sm py-2 px-5 flex items-center gap-2 shrink-0"
            >
              <Wrench size={14} />
              Book a Repair
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            className="lg:hidden p-2 rounded-lg text-foreground hover:bg-secondary transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      {/* ── Promo Banner ── */}
      <div className="bg-primary text-primary-foreground hidden sm:block">
        <div className="section-container flex items-center justify-between h-9 text-xs">
          <div className="flex items-center gap-2">
            <BookOpen size={13} />
            <span className="font-medium">
              Students &amp; Teachers get <strong>10% off</strong> repairs and accessories all school year 📚
            </span>
          </div>
          <Link to="/phone-repairs" className="font-semibold underline underline-offset-2 hover:text-primary-foreground/80 transition-colors font-button shrink-0">
            Learn More →
          </Link>
        </div>
      </div>

      {/* ── Mobile Menu ── */}
      <div
        className={`lg:hidden fixed inset-0 z-[150] transition-all duration-300 ${mobileOpen ? "pointer-events-auto" : "pointer-events-none"}`}
      >
        {/* Backdrop */}
        <div
          className={`absolute inset-0 bg-foreground/50 transition-opacity duration-300 ${mobileOpen ? "opacity-100" : "opacity-0"}`}
          onClick={() => setMobileOpen(false)}
        />
        {/* Drawer */}
        <div
          className={`absolute top-0 left-0 w-[85%] max-w-sm h-full bg-background shadow-2xl overflow-y-auto transform transition-transform duration-300 ${
            mobileOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          {/* Drawer Header */}
          <div className="flex items-center justify-between p-4 border-b border-border bg-foreground">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                <svg width="16" height="16" viewBox="0 0 28 28" fill="none" className="text-white">
                  <circle cx="14" cy="14" r="4" stroke="currentColor" strokeWidth="2" />
                  <line x1="14" y1="2" x2="14" y2="8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  <line x1="14" y1="20" x2="14" y2="26" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  <path d="M19 9a7 7 0 0 1 0 10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" fill="none" />
                </svg>
              </div>
              <span className="font-heading font-bold text-primary-foreground">Emma <span className="text-primary">Telecom</span></span>
            </div>
            <button onClick={() => setMobileOpen(false)} className="p-1.5 text-primary-foreground/60 hover:text-primary-foreground transition-colors rounded-lg">
              <X size={20} />
            </button>
          </div>

          {/* CTA strip */}
          <div className="flex gap-2 p-4 bg-secondary border-b border-border">
            <Link to="/location" className="btn-outline-primary text-xs py-2 px-3 flex-1 text-center flex items-center justify-center gap-1.5" onClick={() => setMobileOpen(false)}>
              <MapPin size={13} /> Find Location
            </Link>
            <Link to="/book-repair" className="btn-accent text-xs py-2 px-3 flex-1 text-center flex items-center justify-center gap-1.5" onClick={() => setMobileOpen(false)}>
              <Wrench size={13} /> Book Repair
            </Link>
          </div>

          {/* Nav items */}
          <nav className="p-3">
            {navItems.map((item) => (
              <div key={item.label} className="border-b border-border last:border-0">
                <button
                  className="w-full flex items-center justify-between px-3 py-4 text-sm font-semibold text-foreground hover:text-primary transition-colors font-button"
                  onClick={() => setMobileExpanded(mobileExpanded === item.label ? null : item.label)}
                >
                  <div className="flex items-center gap-2.5">
                    <item.icon size={16} className="text-primary" />
                    {item.label}
                  </div>
                  <ChevronDown
                    size={15}
                    className={`text-muted-foreground transition-transform duration-200 ${mobileExpanded === item.label ? "rotate-180 text-primary" : ""}`}
                  />
                </button>
                {mobileExpanded === item.label && (
                  <div className="pb-3 pl-3 flex flex-col gap-0.5">
                    {item.dropdown.map((sub) => (
                      <Link
                        key={sub.label}
                        to={sub.href}
                        className="flex flex-col px-3 py-2.5 rounded-xl hover:bg-secondary transition-colors"
                        onClick={() => setMobileOpen(false)}
                      >
                        <span className="text-sm font-medium text-foreground">{sub.label}</span>
                        {sub.desc && <span className="text-xs text-muted-foreground">{sub.desc}</span>}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Social strip */}
          <div className="p-4 border-t border-border mt-auto">
            <p className="text-xs text-muted-foreground mb-3 uppercase tracking-wider font-semibold">Connect with us</p>
            <div className="flex gap-3">
              <a href="https://wa.me/237600000000" target="_blank" rel="noreferrer"
                className="flex items-center gap-2 text-sm text-foreground/70 hover:text-primary transition-colors">
                <MessageCircle size={18} className="text-primary" /> WhatsApp
              </a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer"
                className="flex items-center gap-2 text-sm text-foreground/70 hover:text-primary transition-colors">
                <Facebook size={18} className="text-primary" /> Facebook
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
