import { LucideIcon } from "lucide-react";

interface PageHeroProps {
  icon: LucideIcon;
  label: string;
  title: string;
  highlight?: string;
  subtitle: string;
  cta?: { label: string; href: string };
  ctaSecondary?: { label: string; href: string };
}

const PageHero = ({ icon: Icon, label, title, highlight, subtitle, cta, ctaSecondary }: PageHeroProps) => (
  <section className="bg-foreground py-16 sm:py-24 relative overflow-hidden">
    <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-accent/10 pointer-events-none" />
    <div className="section-container relative">
      <span className="inline-flex items-center gap-2 bg-primary/20 border border-primary/30 text-primary text-xs font-semibold px-3 py-1.5 rounded-full mb-5 font-button uppercase tracking-wider">
        <Icon size={12} />
        {label}
      </span>
      <h1 className="font-heading font-extrabold text-4xl sm:text-5xl text-white leading-tight mb-5 max-w-2xl">
        {title}{" "}
        {highlight && <span className="text-accent">{highlight}</span>}
      </h1>
      <p className="text-white/65 text-base sm:text-lg max-w-xl leading-relaxed mb-8">{subtitle}</p>
      {(cta || ctaSecondary) && (
        <div className="flex flex-wrap gap-3">
          {cta && (
            <a href={cta.href} className="btn-accent text-sm py-3 px-7 shadow-lg shadow-accent/20">
              {cta.label}
            </a>
          )}
          {ctaSecondary && (
            <a href={ctaSecondary.href} className="border-2 border-white/30 text-white hover:bg-white/10 transition-all rounded-full text-sm py-3 px-7 font-button font-medium">
              {ctaSecondary.label}
            </a>
          )}
        </div>
      )}
    </div>
  </section>
);

export default PageHero;
