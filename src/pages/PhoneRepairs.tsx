import PageLayout from "@/components/PageLayout";
import PageHero from "@/components/PageHero";
import { Smartphone, CheckCircle2, Clock, ShieldCheck, ArrowRight, Star, Wrench, Battery, Droplets, Camera, Volume2, Zap } from "lucide-react";

const repairs = [
  {
    icon: Smartphone,
    title: "Screen Replacement",
    desc: "Cracked, shattered, or unresponsive screens replaced with OEM-quality parts. Walk in — most done in under an hour.",
    price: "From 15,000 XAF",
    time: "~45 min",
  },
  {
    icon: Battery,
    title: "Battery Replacement",
    desc: "Restore full battery life with genuine replacement cells. Stop worrying about running out of charge.",
    price: "From 8,000 XAF",
    time: "~30 min",
  },
  {
    icon: Zap,
    title: "Charging Port Repair",
    desc: "Loose connector or not charging at all? We clean, repair, or replace charging ports for all brands.",
    price: "From 7,000 XAF",
    time: "~40 min",
  },
  {
    icon: Droplets,
    title: "Water Damage Repair",
    desc: "Dropped in water? Our technicians thoroughly clean and dry internal components to restore your device.",
    price: "From 20,000 XAF",
    time: "1–2 days",
  },
  {
    icon: Camera,
    title: "Camera Repair",
    desc: "Blurry, black screen, or broken camera lens? We fix both front and rear cameras for crystal-clear photos.",
    price: "From 12,000 XAF",
    time: "~1 hour",
  },
  {
    icon: Volume2,
    title: "Speaker & Mic Repair",
    desc: "No sound, muffled audio, or mic not working? We restore full audio functionality quickly.",
    price: "From 9,000 XAF",
    time: "~45 min",
  },
];

const brands = ["Samsung", "iPhone", "Tecno", "Infinix", "Huawei", "Xiaomi", "Nokia", "Oppo"];

const PhoneRepairs = () => (
  <PageLayout>
    <PageHero
      icon={Smartphone}
      label="Phone Repairs"
      title="Expert Phone Repairs,"
      highlight="Fast & Affordable"
      subtitle="All major brands. Genuine parts. 90-day warranty on every repair. Walk in or book online."
      cta={{ label: "Book a Repair", href: "/book-repair" }}
      ctaSecondary={{ label: "Find Location", href: "/location" }}
    />

    {/* Trust bar */}
    <div className="bg-secondary border-b border-border">
      <div className="section-container py-4 flex flex-wrap items-center justify-center gap-6 sm:gap-10">
        {[
          { icon: Clock, text: "Same-Day Most Repairs" },
          { icon: ShieldCheck, text: "90-Day Warranty" },
          { icon: Star, text: "4.9★ Customer Rating" },
          { icon: Wrench, text: "Certified Technicians" },
        ].map(({ icon: Icon, text }) => (
          <div key={text} className="flex items-center gap-2 text-sm text-muted-foreground">
            <Icon size={16} className="text-primary" />
            {text}
          </div>
        ))}
      </div>
    </div>

    {/* Repairs Grid */}
    <section className="py-16 sm:py-20">
      <div className="section-container">
        <div className="text-center mb-12">
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-foreground mb-3">
            Our Repair Services
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            From cracked screens to water damage — we fix it all.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {repairs.map((r) => (
            <div key={r.title} className="service-card group flex flex-col">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
                <r.icon size={22} className="text-primary" />
              </div>
              <h3 className="font-heading font-bold text-lg text-foreground mb-2 group-hover:text-primary transition-colors">{r.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed flex-1 mb-4">{r.desc}</p>
              <div className="flex items-center justify-between pt-4 border-t border-border">
                <span className="text-primary font-bold text-sm font-button">{r.price}</span>
                <span className="text-xs text-muted-foreground flex items-center gap-1"><Clock size={12} /> {r.time}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Brands */}
    <section className="py-12 bg-secondary">
      <div className="section-container text-center">
        <p className="text-sm text-muted-foreground uppercase tracking-wider font-semibold mb-6">We Repair All Major Brands</p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          {brands.map((b) => (
            <span key={b} className="bg-card border border-border rounded-full px-5 py-2 text-sm font-semibold text-foreground/70 hover:text-primary hover:border-primary transition-colors cursor-default">
              {b}
            </span>
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="py-14 bg-primary">
      <div className="section-container text-center">
        <h2 className="font-heading font-extrabold text-3xl text-white mb-4">Ready to Fix Your Phone?</h2>
        <p className="text-white/70 mb-7 text-base">Walk in or book online — same-day service available on most repairs.</p>
        <a href="/book-repair" className="btn-accent text-base py-3 px-10 shadow-xl shadow-accent/30">Book a Repair Now</a>
      </div>
    </section>
  </PageLayout>
);

export default PhoneRepairs;
