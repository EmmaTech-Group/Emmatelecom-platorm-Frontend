import PageLayout from "@/components/PageLayout";
import PageHero from "@/components/PageHero";
import { Users, Target, Award, Heart, CheckCircle2, Wrench } from "lucide-react";

const values = [
  { icon: Award, title: "Quality First", desc: "We use only genuine or OEM-grade parts and back every repair with a 90-day warranty." },
  { icon: Heart, title: "Customer Care", desc: "Your satisfaction is our mission. We explain every step and respect your time." },
  { icon: Target, title: "Honest Pricing", desc: "Transparent quotes before we start. No hidden fees, ever." },
  { icon: Users, title: "Community Focus", desc: "We train locals, hire locally, and invest in digital literacy across Cameroon." },
];

const team = [
  { name: "Emmanuel N.", role: "Founder & Lead Technician", initials: "EN" },
  { name: "Fatima A.", role: "Senior Tech Specialist", initials: "FA" },
  { name: "Patrick M.", role: "Training Coordinator", initials: "PM" },
  { name: "Grace T.", role: "Customer Relations", initials: "GT" },
];

const About = () => (
  <PageLayout>
    <PageHero
      icon={Users}
      label="About Us"
      title="Cameroon's Trusted"
      highlight="Tech Partner"
      subtitle="Emma Telecom was founded to bridge the digital gap — offering world-class repairs and digital education to communities across Cameroon."
    />

    {/* Story */}
    <section className="py-16 sm:py-20">
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-block bg-primary/10 text-primary text-xs font-semibold px-3 py-1.5 rounded-full mb-5 font-button uppercase tracking-wider">
              Our Story
            </span>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-foreground mb-5 leading-tight">
              Born from a <span className="text-primary">Need for Reliable</span> Tech Support
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Emma Telecom started in 2019 with a simple mission: provide honest, fast, and affordable tech repair services in Cameroon. We saw too many people stuck with broken phones, slow laptops, and no access to quality digital skills training.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Today, we serve thousands of customers across Douala, Yaoundé, Buea, and beyond — offering everything from screen repairs to digital literacy workshops. We believe technology should work for everyone.
            </p>
            {["5,000+ devices repaired", "500+ students trained", "90-day warranty on all repairs", "Multiple locations across Cameroon"].map((f) => (
              <div key={f} className="flex items-center gap-2.5 mb-2.5">
                <CheckCircle2 size={16} className="text-primary shrink-0" />
                <span className="text-sm text-foreground/80">{f}</span>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { num: "2019", label: "Founded" },
              { num: "5K+", label: "Devices Repaired" },
              { num: "500+", label: "Students Trained" },
              { num: "4.9★", label: "Average Rating" },
            ].map((s) => (
              <div key={s.label} className="bg-secondary border border-border rounded-2xl p-6 text-center">
                <p className="font-heading font-extrabold text-3xl text-primary mb-1">{s.num}</p>
                <p className="text-muted-foreground text-sm">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>

    {/* Values */}
    <section className="py-14 bg-secondary">
      <div className="section-container">
        <div className="text-center mb-12">
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-foreground mb-3">Our Values</h2>
          <p className="text-muted-foreground text-lg max-w-lg mx-auto">The principles that guide everything we do.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {values.map((v) => (
            <div key={v.title} className="service-card text-center">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <v.icon size={22} className="text-primary" />
              </div>
              <h3 className="font-heading font-bold text-base text-foreground mb-2">{v.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Team */}
    <section className="py-14">
      <div className="section-container">
        <div className="text-center mb-12">
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-foreground mb-3">Meet Our Team</h2>
          <p className="text-muted-foreground text-lg max-w-lg mx-auto">Passionate professionals dedicated to your tech success.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {team.map((t) => (
            <div key={t.name} className="service-card text-center">
              <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center mx-auto mb-4">
                <span className="font-heading font-bold text-white text-lg">{t.initials}</span>
              </div>
              <h3 className="font-heading font-bold text-base text-foreground">{t.name}</h3>
              <p className="text-muted-foreground text-sm mt-1">{t.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="py-14 bg-primary">
      <div className="section-container text-center">
        <h2 className="font-heading font-extrabold text-3xl text-white mb-4">Work With Us or Get Repaired</h2>
        <p className="text-white/70 mb-7">Have a device that needs fixing? Or want to join our growing team?</p>
        <div className="flex flex-wrap justify-center gap-3">
          <a href="/book-repair" className="btn-accent text-sm py-3 px-8 shadow-xl shadow-accent/30">Book a Repair</a>
          <a href="/contact" className="border-2 border-white/30 text-white hover:bg-white/10 transition-all rounded-full text-sm py-3 px-8 font-button font-medium">Contact Us</a>
        </div>
      </div>
    </section>
  </PageLayout>
);

export default About;
