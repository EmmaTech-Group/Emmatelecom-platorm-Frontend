import heroImage from "@/assets/hero-technician.jpg";

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden bg-foreground">
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Technician repairing a smartphone"
          className="w-full h-full object-cover opacity-40"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 to-foreground/40" />
      </div>

      <div className="relative section-container py-20 sm:py-28 lg:py-36">
        <div className="max-w-2xl animate-fade-in-up">
          <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl text-primary-foreground leading-tight mb-6">
            Fast &amp; Reliable{" "}
            <span className="text-accent">Tech Repair</span>{" "}
            Services
          </h1>
          <p className="text-lg sm:text-xl text-primary-foreground/80 mb-8 font-body leading-relaxed">
            Phones, Laptops, Software, Internet, Training — all in one place.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="#" className="btn-accent text-base py-3 px-8 shadow-lg">
              Book a Repair
            </a>
            <a href="#services" className="btn-outline-primary border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-foreground text-base py-3 px-8">
              Our Services
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
