import PageLayout from "@/components/PageLayout";
import PageHero from "@/components/PageHero";
import { MessageCircle, Phone, MapPin, Mail, Clock, Send, Facebook, Instagram, Twitter } from "lucide-react";
import { useState } from "react";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <PageLayout>
      <PageHero
        icon={MessageCircle}
        label="Contact Us"
        title="Get in Touch with"
        highlight="Emma Telecom"
        subtitle="We're here to help. Reach out via WhatsApp, phone, or our contact form and we'll get back to you fast."
      />

      <section className="py-16 sm:py-20">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Contact Info */}
            <div className="space-y-5">
              <h2 className="font-heading font-extrabold text-2xl text-foreground mb-6">Contact Information</h2>

              {[
                {
                  icon: MessageCircle,
                  label: "WhatsApp",
                  value: "+237 600 000 000",
                  href: "https://wa.me/237600000000",
                  color: "bg-[#25D366]/10 text-[#25D366]",
                },
                {
                  icon: Phone,
                  label: "Phone",
                  value: "+237 200 000 000",
                  href: "tel:+237200000000",
                  color: "bg-primary/10 text-primary",
                },
                {
                  icon: Mail,
                  label: "Email",
                  value: "hello@emmtelecom.cm",
                  href: "mailto:hello@emmtelecom.cm",
                  color: "bg-accent/10 text-accent",
                },
                {
                  icon: MapPin,
                  label: "Address",
                  value: "Akwa, Douala, Cameroon",
                  href: "/location",
                  color: "bg-primary/10 text-primary",
                },
                {
                  icon: Clock,
                  label: "Hours",
                  value: "Mon–Sat: 8am–7pm | Sun: 10am–4pm",
                  href: undefined,
                  color: "bg-secondary text-muted-foreground",
                },
              ].map(({ icon: Icon, label, value, href, color }) => (
                <div key={label} className="flex items-start gap-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${color}`}>
                    <Icon size={18} />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wider mb-0.5">{label}</p>
                    {href ? (
                      <a href={href} className="text-sm text-foreground hover:text-primary transition-colors font-medium">{value}</a>
                    ) : (
                      <p className="text-sm text-foreground font-medium">{value}</p>
                    )}
                  </div>
                </div>
              ))}

              <div className="pt-4 border-t border-border">
                <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold mb-3">Follow Us</p>
                <div className="flex gap-3">
                  {[
                    { icon: Facebook, href: "#", label: "Facebook" },
                    { icon: Instagram, href: "#", label: "Instagram" },
                    { icon: Twitter, href: "#", label: "Twitter" },
                  ].map(({ icon: Icon, href, label }) => (
                    <a key={label} href={href} className="w-9 h-9 rounded-full bg-secondary border border-border flex items-center justify-center hover:bg-primary hover:border-primary hover:text-white transition-all text-muted-foreground" aria-label={label}>
                      <Icon size={15} />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              {submitted ? (
                <div className="bg-primary/10 border border-primary/30 rounded-2xl p-10 text-center">
                  <div className="w-14 h-14 rounded-full bg-primary flex items-center justify-center mx-auto mb-4">
                    <Send size={22} className="text-white" />
                  </div>
                  <h3 className="font-heading font-bold text-xl text-foreground mb-2">Message Sent!</h3>
                  <p className="text-muted-foreground">Thanks for reaching out. We'll get back to you within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="bg-card border border-border rounded-2xl p-6 sm:p-8 space-y-5">
                  <h2 className="font-heading font-extrabold text-2xl text-foreground mb-2">Send Us a Message</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">Full Name *</label>
                      <input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Your name" className="w-full border border-border rounded-xl px-4 py-2.5 text-sm text-foreground bg-background focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all" />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">Email</label>
                      <input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="your@email.com" className="w-full border border-border rounded-xl px-4 py-2.5 text-sm text-foreground bg-background focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all" />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">Phone / WhatsApp *</label>
                      <input required value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="+237 600 000 000" className="w-full border border-border rounded-xl px-4 py-2.5 text-sm text-foreground bg-background focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all" />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">Subject</label>
                      <select value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} className="w-full border border-border rounded-xl px-4 py-2.5 text-sm text-foreground bg-background focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all">
                        <option value="">Select a topic</option>
                        <option>Phone Repair</option>
                        <option>Laptop Repair</option>
                        <option>Software Services</option>
                        <option>Internet Setup</option>
                        <option>Training Program</option>
                        <option>General Inquiry</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">Message *</label>
                    <textarea required rows={5} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="Tell us about your device, issue, or question..." className="w-full border border-border rounded-xl px-4 py-2.5 text-sm text-foreground bg-background focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all resize-none" />
                  </div>
                  <button type="submit" className="btn-accent w-full text-sm py-3 flex items-center justify-center gap-2">
                    <Send size={15} /> Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Map placeholder */}
      <section className="bg-secondary py-10">
        <div className="section-container">
          <div className="bg-muted border border-border rounded-2xl h-56 flex items-center justify-center">
            <div className="text-center">
              <MapPin size={32} className="text-primary mx-auto mb-2" />
              <p className="font-heading font-bold text-foreground">Akwa, Douala, Cameroon</p>
              <p className="text-muted-foreground text-sm">Open Monday–Saturday 8am–7pm</p>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default Contact;
