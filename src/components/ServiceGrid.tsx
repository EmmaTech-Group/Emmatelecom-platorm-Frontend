import { Link } from "react-router-dom";
import { Smartphone, Laptop, Code, Wifi, GraduationCap, ArrowRight } from "lucide-react";

const services = [
  {
    icon: Smartphone,
    title: "Phone Repairs",
    description: "Screen replacements, battery swaps, charging port fixes, water damage recovery for all major brands.",
    href: "/phone-repairs",
    color: "bg-blue-50 text-primary",
  },
  {
    icon: Laptop,
    title: "Laptop Repairs",
    description: "Hardware upgrades, screen fixes, keyboard replacements, SSD upgrades, and full diagnostics.",
    href: "/tech-services",
    color: "bg-orange-50 text-accent",
  },
  {
    icon: Code,
    title: "Software Services",
    description: "Virus removal, OS installation, data recovery, cloud backup setup, and software troubleshooting.",
    href: "/tech-services",
    color: "bg-blue-50 text-primary",
  },
  {
    icon: Wifi,
    title: "Internet Setup",
    description: "Home and office Wi-Fi installation, network optimization, router configuration, and ISP troubleshooting.",
    href: "/tech-services",
    color: "bg-orange-50 text-accent",
  },
  {
    icon: GraduationCap,
    title: "Digital Skills Training",
    description: "Workshops on smartphone basics, computer skills, internet safety, and digital literacy for all ages.",
    href: "/training",
    color: "bg-blue-50 text-primary",
  },
];

const ServiceGrid = () => {
  return (
    <section id="services" className="py-16 sm:py-24 bg-secondary">
      <div className="section-container">
        <div className="text-center mb-14">
          <span className="inline-block bg-primary/10 text-primary text-xs font-semibold px-3 py-1.5 rounded-full mb-4 font-button uppercase tracking-wider">
            What We Do
          </span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-foreground mb-4 leading-tight">
            Expert Tech Solutions
            <br />
            <span className="text-primary">Under One Roof</span>
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Fast, affordable, and reliable — from screen repairs to digital skills training.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service, i) => (
            <div
              key={service.title}
              className={`service-card flex flex-col group relative overflow-hidden ${
                i === 4 ? "sm:col-span-2 lg:col-span-1" : ""
              }`}
            >
              {/* Accent bar */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-t-2xl" />

              <div className={`w-14 h-14 rounded-2xl ${service.color.split(" ")[0]} flex items-center justify-center mb-5`}>
                <service.icon className={service.color.split(" ")[1]} size={26} />
              </div>
              <h3 className="font-heading font-bold text-xl text-foreground mb-2 group-hover:text-primary transition-colors">
                {service.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed flex-1 mb-5">
                {service.description}
              </p>
              <Link
                to={service.href}
                className="inline-flex items-center gap-1.5 text-primary font-semibold text-sm group-hover:gap-2.5 transition-all font-button"
              >
                Learn More <ArrowRight size={15} />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceGrid;
