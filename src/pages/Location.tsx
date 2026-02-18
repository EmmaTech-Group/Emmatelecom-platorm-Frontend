import PageLayout from "@/components/PageLayout";
import PageHero from "@/components/PageHero";
import { MapPin, Phone, Clock, MessageCircle, ChevronRight } from "lucide-react";

const locations = [
  {
    name: "Emma Telecom — Douala (Main)",
    address: "Rue de Akwa, Douala, Littoral, Cameroon",
    phone: "+237 600 000 000",
    whatsapp: "https://wa.me/237600000000",
    hours: "Mon–Sat: 8am–7pm | Sun: 10am–4pm",
    services: ["Phone Repairs", "Laptop Repairs", "Software Services", "Internet Setup", "Training"],
    badge: "Flagship Store",
  },
  {
    name: "Emma Telecom — Yaoundé",
    address: "Carrefour Bastos, Yaoundé, Centre, Cameroon",
    phone: "+237 600 111 222",
    whatsapp: "https://wa.me/237600111222",
    hours: "Mon–Sat: 8:30am–6:30pm",
    services: ["Phone Repairs", "Laptop Repairs", "Software Services"],
    badge: "Coming Soon",
  },
  {
    name: "Emma Telecom — Buea",
    address: "Molyko, Buea, South West, Cameroon",
    phone: "+237 600 333 444",
    whatsapp: "https://wa.me/237600333444",
    hours: "Mon–Sat: 9am–6pm",
    services: ["Phone Repairs", "Training Programs"],
    badge: "Coming Soon",
  },
];

const Location = () => (
  <PageLayout>
    <PageHero
      icon={MapPin}
      label="Our Locations"
      title="Find Emma Telecom"
      highlight="Near You"
      subtitle="Visit us in Douala, Yaoundé, or Buea. Walk-ins welcome — no appointment needed for most repairs."
    />

    <section className="py-16 sm:py-20">
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {locations.map((loc) => (
            <div key={loc.name} className="service-card flex flex-col relative">
              {loc.badge && (
                <span className={`absolute top-4 right-4 text-xs font-bold px-2.5 py-1 rounded-full font-button ${loc.badge === "Flagship Store" ? "bg-primary text-white" : "bg-secondary text-muted-foreground border border-border"}`}>
                  {loc.badge}
                </span>
              )}

              <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <MapPin size={20} className="text-primary" />
              </div>

              <h3 className="font-heading font-bold text-lg text-foreground mb-3 pr-20">{loc.name}</h3>

              <div className="space-y-3 mb-5 flex-1">
                <div className="flex items-start gap-2.5 text-sm text-muted-foreground">
                  <MapPin size={14} className="text-primary shrink-0 mt-0.5" />
                  {loc.address}
                </div>
                <div className="flex items-center gap-2.5 text-sm text-muted-foreground">
                  <Phone size={14} className="text-primary shrink-0" />
                  <a href={`tel:${loc.phone}`} className="hover:text-primary transition-colors">{loc.phone}</a>
                </div>
                <div className="flex items-start gap-2.5 text-sm text-muted-foreground">
                  <Clock size={14} className="text-primary shrink-0 mt-0.5" />
                  {loc.hours}
                </div>
              </div>

              <div className="mb-4">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Services Available</p>
                <div className="flex flex-wrap gap-1.5">
                  {loc.services.map((s) => (
                    <span key={s} className="text-xs bg-secondary border border-border rounded-full px-2.5 py-0.5 text-foreground/70">{s}</span>
                  ))}
                </div>
              </div>

              <div className="flex gap-2 pt-4 border-t border-border">
                <a
                  href={loc.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 flex items-center justify-center gap-1.5 bg-[#25D366]/10 text-[#25D366] border border-[#25D366]/30 hover:bg-[#25D366]/20 transition-colors rounded-xl py-2.5 text-xs font-semibold font-button"
                >
                  <MessageCircle size={13} /> WhatsApp
                </a>
                <a
                  href={`tel:${loc.phone}`}
                  className="flex-1 flex items-center justify-center gap-1.5 bg-primary/10 text-primary border border-primary/30 hover:bg-primary/20 transition-colors rounded-xl py-2.5 text-xs font-semibold font-button"
                >
                  <Phone size={13} /> Call Us
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Walk-in banner */}
        <div className="mt-10 bg-secondary border border-border rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-5">
          <div>
            <h3 className="font-heading font-bold text-xl text-foreground mb-1">No appointment? No problem.</h3>
            <p className="text-muted-foreground text-sm">Walk in any time during business hours — most repairs done same day.</p>
          </div>
          <a href="/book-repair" className="btn-accent text-sm py-3 px-7 shrink-0">Book Online Instead</a>
        </div>
      </div>
    </section>
  </PageLayout>
);

export default Location;
