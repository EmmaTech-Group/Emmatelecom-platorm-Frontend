import { BookOpen } from "lucide-react";

const PromoBanner = () => {
  return (
    <section className="bg-primary">
      <div className="section-container py-10 sm:py-14 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <BookOpen className="text-primary-foreground shrink-0" size={40} />
          <div>
            <h3 className="font-heading font-bold text-xl sm:text-2xl text-primary-foreground">
              Students &amp; Teachers get 10% off 📚
            </h3>
            <p className="text-primary-foreground/80 text-sm mt-1">
              Repairs and accessories — all school year long.
            </p>
          </div>
        </div>
        <a href="#" className="btn-accent text-sm py-2.5 px-6 shrink-0 shadow-lg">
          Learn More
        </a>
      </div>
    </section>
  );
};

export default PromoBanner;
