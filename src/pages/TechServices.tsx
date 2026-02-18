import PageLayout from "@/components/PageLayout";
import PageHero from "@/components/PageHero";
import { Laptop, HardDrive, Shield, Cpu, Wifi, Code, ArrowRight, Clock, ShieldCheck, Star, Wrench } from "lucide-react";

const services = [
  {
    icon: Laptop,
    title: "Laptop Repairs",
    desc: "Screen replacements, keyboard fixes, hinge repairs, power issues, and full hardware diagnostics.",
    price: "From 20,000 XAF",
    time: "1–3 days",
  },
  {
    icon: HardDrive,
    title: "Data Recovery",
    desc: "Recover lost, deleted, or corrupted files from hard drives, SSDs, USB drives, and memory cards.",
    price: "From 25,000 XAF",
    time: "1–5 days",
  },
  {
    icon: Cpu,
    title: "Hardware Upgrades",
    desc: "Boost your PC's performance with RAM upgrades, SSD installations, or graphics card replacements.",
    price: "From 15,000 XAF",
    time: "~2 hours",
  },
  {
    icon: Shield,
    title: "Virus & Malware Removal",
    desc: "Complete virus scan and removal, malware cleanup, and security hardening to protect your device.",
    price: "From 10,000 XAF",
    time: "~3 hours",
  },
  {
    icon: Wifi,
    title: "Network & Internet Setup",
    desc: "Home and office Wi-Fi setup, router configuration, network troubleshooting, and LAN installation.",
    price: "From 12,000 XAF",
    time: "~2 hours",
  },
  {
    icon: Code,
    title: "Software Installation",
    desc: "OS installation (Windows, Linux), driver setup, productivity software, antivirus, and configuration.",
    price: "From 8,000 XAF",
    time: "~2 hours",
  },
];

const TechServices = () => (
  <PageLayout>
    <PageHero
      icon={Laptop}
      label="Tech Services"
      title="Full-Service Tech"
      highlight="Repairs & Support"
      subtitle="Laptops, data recovery, hardware upgrades, virus removal, network setup — we handle everything tech."
      cta={{ label: "Book a Service", href: "/book-repair" }}
      ctaSecondary={{ label: "Call Us", href: "tel:+237600000000" }}
    />

    {/* Trust bar */}
    <div className="bg-secondary border-b border-border">
      <div className="section-container py-4 flex flex-wrap items-center justify-center gap-6 sm:gap-10">
        {[
          { icon: Clock, text: "Fast Turnaround" },
          { icon: ShieldCheck, text: "90-Day Warranty" },
          { icon: Star, text: "4.9★ Rated" },
          { icon: Wrench, text: "Expert Technicians" },
        ].map(({ icon: Icon, text }) => (
          <div key={text} className="flex items-center gap-2 text-sm text-muted-foreground">
            <Icon size={16} className="text-primary" />
            {text}
          </div>
        ))}
      </div>
    </div>

    {/* Services Grid */}
    <section className="py-16 sm:py-20">
      <div className="section-container">
        <div className="text-center mb-12">
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-foreground mb-3">
            What We Offer
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Comprehensive tech support for homes and businesses.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s) => (
            <div key={s.title} className="service-card group flex flex-col">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
                <s.icon size={22} className="text-primary" />
              </div>
              <h3 className="font-heading font-bold text-lg text-foreground mb-2 group-hover:text-primary transition-colors">{s.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed flex-1 mb-4">{s.desc}</p>
              <div className="flex items-center justify-between pt-4 border-t border-border">
                <span className="text-primary font-bold text-sm font-button">{s.price}</span>
                <span className="text-xs text-muted-foreground flex items-center gap-1"><Clock size={12} /> {s.time}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Process */}
    <section className="py-14 bg-secondary">
      <div className="section-container">
        <h2 className="font-heading font-extrabold text-3xl text-center text-foreground mb-10">How It Works</h2>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
          {[
            { step: "01", title: "Bring In / Book", desc: "Walk in or book a service online — no appointment needed." },
            { step: "02", title: "Free Diagnosis", desc: "Our technician diagnoses your device for free and gives you a quote." },
            { step: "03", title: "Repair / Service", desc: "We fix it fast using quality parts and proven techniques." },
            { step: "04", title: "Pick Up & Pay", desc: "Collect your fully repaired device. 90-day warranty included." },
          ].map((p) => (
            <div key={p.step} className="text-center">
              <div className="w-14 h-14 rounded-full bg-primary flex items-center justify-center mx-auto mb-4">
                <span className="font-heading font-extrabold text-white text-lg">{p.step}</span>
              </div>
              <h3 className="font-heading font-bold text-base text-foreground mb-2">{p.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="py-14 bg-primary">
      <div className="section-container text-center">
        <h2 className="font-heading font-extrabold text-3xl text-white mb-4">Need Tech Support?</h2>
        <p className="text-white/70 mb-7">Book a service today and get a free diagnosis.</p>
        <a href="/book-repair" className="btn-accent text-base py-3 px-10 shadow-xl shadow-accent/30">Book a Service</a>
      </div>
    </section>
  </PageLayout>
);

export default TechServices;
