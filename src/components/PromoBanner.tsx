import { BookOpen, Tag } from "lucide-react";

const PromoBanner = () => {
  return (
    <section className="bg-gradient-to-r from-primary to-primary/80 relative overflow-hidden">
      {/* Decorative circles */}
      <div className="absolute -top-8 -right-8 w-40 h-40 bg-white/5 rounded-full" />
      <div className="absolute -bottom-10 right-32 w-24 h-24 bg-white/5 rounded-full" />

      <div className="section-container py-10 sm:py-12 flex flex-col sm:flex-row items-center justify-between gap-6 relative">
        <div className="flex items-center gap-5">
          <div className="w-14 h-14 rounded-2xl bg-white/15 flex items-center justify-center shrink-0">
            <BookOpen className="text-white" size={26} />
          </div>
          <div>
            <div className="inline-flex items-center gap-1.5 bg-accent text-white text-xs font-bold px-2.5 py-1 rounded-full mb-2 font-button uppercase tracking-wide">
              <Tag size={10} />
              Limited Offer
            </div>
            <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-white leading-tight">
              Students &amp; Teachers get <span className="text-accent bg-white/10 px-1 rounded">10% off</span> 📚
            </h3>
            <p className="text-white/75 text-sm mt-1">
              On all repairs and accessories — all school year long. Show your student or staff ID.
            </p>
          </div>
        </div>
        <a
          href="#"
          className="btn-accent shrink-0 shadow-xl shadow-accent/30 text-sm py-3 px-7 border-2 border-accent/0 hover:border-white/30 transition-all"
        >
          Learn More →
        </a>
      </div>
    </section>
  );
};

export default PromoBanner;
