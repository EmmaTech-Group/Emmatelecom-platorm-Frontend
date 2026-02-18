import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-technician.jpg";
import { Wrench, MapPin, CheckCircle2, Clock, ShieldCheck, Star } from "lucide-react";

const badges = [
  { icon: Clock, label: "Same-Day Service" },
  { icon: ShieldCheck, label: "90-Day Warranty" },
  { icon: Star, label: "4.9★ Rated" },
];

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden bg-foreground min-h-[560px] lg:min-h-[640px] flex items-center">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Technician repairing a smartphone"
          className="w-full h-full object-cover object-center opacity-30"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground via-foreground/85 to-foreground/20" />
      </div>

      <div className="relative section-container py-16 sm:py-24 lg:py-32 w-full">
        <div className="max-w-2xl animate-fade-in-up">
          {/* Label */}
          <span className="inline-flex items-center gap-2 bg-primary/20 border border-primary/40 text-primary px-3 py-1.5 rounded-full text-xs font-semibold mb-6 font-button">
            <CheckCircle2 size={13} />
            Trusted Tech Repair — Cameroon's #1 Choice
          </span>

          <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-[3.5rem] text-white leading-[1.1] mb-6 tracking-tight">
            Fast &amp; Reliable{" "}
            <span className="text-accent">Tech Repair</span>{" "}
            <br className="hidden sm:block" />
            Services
          </h1>

          <p className="text-base sm:text-lg text-white/75 mb-8 leading-relaxed max-w-lg">
            Phones, Laptops, Software, Internet, Training — all in one place. Walk in or book online today.
          </p>

          <div className="flex flex-wrap gap-3 mb-10">
            <Link to="/book-repair" className="btn-accent text-sm py-3 px-7 flex items-center gap-2 shadow-xl shadow-accent/20">
              <Wrench size={16} />
              Book a Repair
            </Link>
            <a
              href="#services"
              className="border-2 border-white/40 text-white hover:bg-white/10 transition-all rounded-full text-sm py-3 px-7 flex items-center gap-2 font-button font-medium"
            >
              <MapPin size={16} />
              Our Services
            </a>
          </div>

          {/* Trust badges */}
          <div className="flex flex-wrap gap-4">
            {badges.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2 bg-white/8 border border-white/15 rounded-full px-4 py-2">
                <Icon size={14} className="text-accent" />
                <span className="text-white/85 text-xs font-medium font-body">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
