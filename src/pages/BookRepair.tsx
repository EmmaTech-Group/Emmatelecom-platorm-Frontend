import PageLayout from "@/components/PageLayout";
import PageHero from "@/components/PageHero";
import { Wrench, Smartphone, Laptop, Code, Wifi, GraduationCap, CheckCircle2, Clock, MessageCircle } from "lucide-react";
import { useState } from "react";

const serviceOptions = [
  { icon: Smartphone, label: "Phone Repair" },
  { icon: Laptop, label: "Laptop Repair" },
  { icon: Code, label: "Software Services" },
  { icon: Wifi, label: "Internet Setup" },
  { icon: GraduationCap, label: "Training Program" },
];

const BookRepair = () => {
  const [step, setStep] = useState(1);
  const [selected, setSelected] = useState("");
  const [form, setForm] = useState({ name: "", phone: "", date: "", time: "", device: "", issue: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <PageLayout>
      <PageHero
        icon={Wrench}
        label="Book a Repair"
        title="Book Your"
        highlight="Repair Online"
        subtitle="Fill out the form and we'll confirm your appointment within 30 minutes via WhatsApp or phone."
      />

      <section className="py-16 sm:py-20">
        <div className="section-container max-w-3xl">
          {submitted ? (
            <div className="bg-primary/10 border border-primary/30 rounded-2xl p-10 sm:p-14 text-center">
              <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center mx-auto mb-5">
                <CheckCircle2 size={28} className="text-white" />
              </div>
              <h2 className="font-heading font-extrabold text-3xl text-foreground mb-3">Booking Received!</h2>
              <p className="text-muted-foreground text-base mb-6">
                Thanks <strong>{form.name}</strong>! We'll confirm your <strong>{selected}</strong> appointment shortly via WhatsApp or phone.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <a href="https://wa.me/237600000000" target="_blank" rel="noreferrer" className="btn-accent text-sm py-2.5 px-6 flex items-center gap-2">
                  <MessageCircle size={15} /> Chat on WhatsApp
                </a>
                <a href="/" className="btn-outline-primary text-sm py-2.5 px-6">Back to Home</a>
              </div>
            </div>
          ) : (
            <div className="bg-card border border-border rounded-2xl p-6 sm:p-8">
              {/* Steps indicator */}
              <div className="flex items-center gap-2 mb-8">
                {[1, 2, 3].map((s) => (
                  <div key={s} className="flex items-center gap-2 flex-1">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold font-heading shrink-0 transition-colors ${step >= s ? "bg-primary text-white" : "bg-secondary border border-border text-muted-foreground"}`}>
                      {step > s ? <CheckCircle2 size={14} /> : s}
                    </div>
                    <span className={`text-xs font-semibold hidden sm:block ${step >= s ? "text-primary" : "text-muted-foreground"}`}>
                      {s === 1 ? "Service" : s === 2 ? "Details" : "Confirm"}
                    </span>
                    {s < 3 && <div className={`flex-1 h-0.5 rounded-full ${step > s ? "bg-primary" : "bg-border"}`} />}
                  </div>
                ))}
              </div>

              {/* Step 1: Choose service */}
              {step === 1 && (
                <div>
                  <h2 className="font-heading font-bold text-xl text-foreground mb-6">What service do you need?</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                    {serviceOptions.map(({ icon: Icon, label }) => (
                      <button
                        key={label}
                        onClick={() => setSelected(label)}
                        className={`flex items-center gap-4 p-4 rounded-xl border-2 transition-all text-left ${selected === label ? "border-primary bg-primary/5" : "border-border hover:border-primary/40"}`}
                      >
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${selected === label ? "bg-primary/15" : "bg-secondary"}`}>
                          <Icon size={18} className={selected === label ? "text-primary" : "text-muted-foreground"} />
                        </div>
                        <span className={`font-semibold text-sm font-button ${selected === label ? "text-primary" : "text-foreground"}`}>{label}</span>
                        {selected === label && <CheckCircle2 size={16} className="text-primary ml-auto shrink-0" />}
                      </button>
                    ))}
                  </div>
                  <button disabled={!selected} onClick={() => setStep(2)} className={`btn-accent w-full text-sm py-3 ${!selected ? "opacity-40 cursor-not-allowed" : ""}`}>
                    Continue →
                  </button>
                </div>
              )}

              {/* Step 2: Details */}
              {step === 2 && (
                <form onSubmit={(e) => { e.preventDefault(); setStep(3); }}>
                  <h2 className="font-heading font-bold text-xl text-foreground mb-6">Your Details</h2>
                  <div className="space-y-4 mb-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">Full Name *</label>
                        <input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Your name" className="w-full border border-border rounded-xl px-4 py-2.5 text-sm text-foreground bg-background focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all" />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">Phone / WhatsApp *</label>
                        <input required value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="+237 600 000 000" className="w-full border border-border rounded-xl px-4 py-2.5 text-sm text-foreground bg-background focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all" />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">Preferred Date</label>
                        <input type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} className="w-full border border-border rounded-xl px-4 py-2.5 text-sm text-foreground bg-background focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all" />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">Preferred Time</label>
                        <select value={form.time} onChange={e => setForm({ ...form, time: e.target.value })} className="w-full border border-border rounded-xl px-4 py-2.5 text-sm text-foreground bg-background focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all">
                          <option value="">Any time</option>
                          <option>Morning (8am – 12pm)</option>
                          <option>Afternoon (12pm – 4pm)</option>
                          <option>Evening (4pm – 7pm)</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">Device Model</label>
                      <input value={form.device} onChange={e => setForm({ ...form, device: e.target.value })} placeholder="e.g. Samsung Galaxy A54, HP Pavilion..." className="w-full border border-border rounded-xl px-4 py-2.5 text-sm text-foreground bg-background focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all" />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">Describe the Issue *</label>
                      <textarea required rows={4} value={form.issue} onChange={e => setForm({ ...form, issue: e.target.value })} placeholder="What's wrong with your device? The more detail, the better..." className="w-full border border-border rounded-xl px-4 py-2.5 text-sm text-foreground bg-background focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all resize-none" />
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <button type="button" onClick={() => setStep(1)} className="btn-outline-primary text-sm py-2.5 px-5">← Back</button>
                    <button type="submit" className="btn-accent flex-1 text-sm py-2.5">Review Booking →</button>
                  </div>
                </form>
              )}

              {/* Step 3: Review & Submit */}
              {step === 3 && (
                <form onSubmit={handleSubmit}>
                  <h2 className="font-heading font-bold text-xl text-foreground mb-6">Review Your Booking</h2>
                  <div className="bg-secondary rounded-2xl p-5 mb-6 space-y-3">
                    {[
                      { label: "Service", value: selected },
                      { label: "Name", value: form.name },
                      { label: "Phone", value: form.phone },
                      { label: "Date", value: form.date || "Flexible" },
                      { label: "Time", value: form.time || "Any time" },
                      { label: "Device", value: form.device || "—" },
                      { label: "Issue", value: form.issue },
                    ].map(({ label, value }) => (
                      <div key={label} className="flex items-start gap-3">
                        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider min-w-[72px]">{label}</span>
                        <span className="text-sm text-foreground">{value}</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex items-start gap-2.5 bg-primary/8 border border-primary/20 rounded-xl p-4 mb-6">
                    <CheckCircle2 size={16} className="text-primary shrink-0 mt-0.5" />
                    <p className="text-sm text-foreground/80">
                      We'll confirm this booking via <strong>WhatsApp or phone</strong> within 30 minutes during business hours.
                    </p>
                  </div>
                  <div className="flex gap-3">
                    <button type="button" onClick={() => setStep(2)} className="btn-outline-primary text-sm py-2.5 px-5">← Edit</button>
                    <button type="submit" className="btn-accent flex-1 text-sm py-2.5 flex items-center justify-center gap-2">
                      <CheckCircle2 size={15} /> Confirm Booking
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}

          {/* Quick contact */}
          <div className="mt-6 bg-secondary border border-border rounded-2xl p-5 flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
            <div className="w-10 h-10 rounded-full bg-[#25D366]/15 flex items-center justify-center shrink-0">
              <MessageCircle size={18} className="text-[#25D366]" />
            </div>
            <div className="flex-1">
              <p className="font-semibold text-foreground text-sm">Prefer to book via WhatsApp?</p>
              <p className="text-muted-foreground text-xs mt-0.5">Send us a message and we'll set everything up for you.</p>
            </div>
            <a href="https://wa.me/237600000000?text=Hi%2C%20I'd%20like%20to%20book%20a%20repair" target="_blank" rel="noreferrer"
              className="bg-[#25D366] text-white text-xs font-semibold px-5 py-2.5 rounded-full hover:bg-[#25D366]/90 transition-colors font-button shrink-0 flex items-center gap-1.5">
              <MessageCircle size={13} /> Chat Now
            </a>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default BookRepair;
