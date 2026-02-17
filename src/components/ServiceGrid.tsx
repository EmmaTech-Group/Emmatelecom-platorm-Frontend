import { Smartphone, Laptop, Code, Wifi, GraduationCap, ArrowRight } from "lucide-react";

const services = [
  {
    icon: Smartphone,
    title: "Phone Repairs",
    description: "Screen replacements, battery swaps, water damage recovery, and more for all major brands.",
    href: "#",
  },
  {
    icon: Laptop,
    title: "Laptop Repairs",
    description: "Hardware upgrades, screen fixes, keyboard replacements, and full diagnostics.",
    href: "#",
  },
  {
    icon: Code,
    title: "Software Services",
    description: "Virus removal, OS installation, data recovery, and software troubleshooting.",
    href: "#",
  },
  {
    icon: Wifi,
    title: "Internet Setup",
    description: "Home and office network installation, Wi-Fi optimization, and ISP troubleshooting.",
    href: "#",
  },
  {
    icon: GraduationCap,
    title: "Digital Skills Training",
    description: "Learn smartphone basics, computer skills, internet safety, and digital literacy.",
    href: "#",
  },
];

const ServiceGrid = () => {
  return (
    <section id="services" className="py-16 sm:py-24 bg-secondary">
      <div className="section-container">
        <div className="text-center mb-12">
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-foreground mb-4">
            Our Services
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Expert tech solutions under one roof — fast, affordable, and reliable.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div key={service.title} className="service-card flex flex-col">
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <service.icon className="text-primary" size={28} />
              </div>
              <h3 className="font-heading font-semibold text-xl text-foreground mb-2">
                {service.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed flex-1 mb-4">
                {service.description}
              </p>
              <a
                href={service.href}
                className="inline-flex items-center gap-1 text-primary font-medium text-sm hover:gap-2 transition-all font-button"
              >
                Learn More <ArrowRight size={16} />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceGrid;
