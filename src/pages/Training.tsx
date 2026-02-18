import PageLayout from "@/components/PageLayout";
import PageHero from "@/components/PageHero";
import { GraduationCap, CheckCircle2, Calendar, Users, Clock, BookOpen, Monitor, Shield, Globe, Briefcase } from "lucide-react";

const courses = [
  {
    icon: Monitor,
    title: "Computer Basics",
    level: "Beginner",
    duration: "2 weeks",
    desc: "Learn to use a computer confidently — mouse, keyboard, files, folders, and essential applications.",
    topics: ["Using Windows/Mac", "File management", "Word & Excel basics", "Printing & typing"],
  },
  {
    icon: BookOpen,
    title: "Smartphone Mastery",
    level: "Beginner",
    duration: "1 week",
    desc: "Get the most out of your smartphone — apps, settings, photos, WhatsApp, mobile banking and more.",
    topics: ["Navigation & settings", "WhatsApp & social media", "Mobile banking safety", "Camera & photos"],
  },
  {
    icon: Globe,
    title: "Internet & Online Safety",
    level: "Beginner–Intermediate",
    duration: "1 week",
    desc: "Browse safely, spot scams, protect your data, and use the internet with confidence.",
    topics: ["Safe browsing", "Email & Gmail", "Spotting phishing & scams", "Password safety"],
  },
  {
    icon: Shield,
    title: "Digital Literacy",
    level: "All Levels",
    duration: "3 weeks",
    desc: "A comprehensive program covering computers, internet, mobile, and digital tools for everyday life.",
    topics: ["Full computer skills", "Internet navigation", "Online communication", "Digital citizen rights"],
  },
  {
    icon: Briefcase,
    title: "Digital Business Tools",
    level: "Intermediate",
    duration: "2 weeks",
    desc: "Use Google Workspace, Zoom, social media, and digital marketing tools to grow your business online.",
    topics: ["Google Docs & Sheets", "Video conferencing", "Social media for business", "Email marketing basics"],
  },
];

const Training = () => (
  <PageLayout>
    <PageHero
      icon={GraduationCap}
      label="Training Programs"
      title="Build Your"
      highlight="Digital Skills"
      subtitle="Hands-on workshops for beginners and professionals. Learn at your own pace in a supportive environment."
      cta={{ label: "Join a Workshop", href: "/book-repair" }}
      ctaSecondary={{ label: "View Schedule", href: "/contact" }}
    />

    {/* Stats */}
    <div className="bg-secondary border-b border-border">
      <div className="section-container py-5 flex flex-wrap items-center justify-center gap-8 sm:gap-14">
        {[
          { num: "500+", label: "Students Trained" },
          { num: "5", label: "Course Programs" },
          { num: "95%", label: "Completion Rate" },
          { num: "4.8★", label: "Avg Rating" },
        ].map((s) => (
          <div key={s.label} className="text-center">
            <p className="font-heading font-extrabold text-2xl text-primary">{s.num}</p>
            <p className="text-muted-foreground text-xs mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>
    </div>

    {/* Courses */}
    <section className="py-16 sm:py-20">
      <div className="section-container">
        <div className="text-center mb-12">
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-foreground mb-3">Our Courses</h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">Practical, hands-on training for all skill levels.</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {courses.map((c) => (
            <div key={c.title} className="service-card flex flex-col sm:flex-row gap-5">
              <div className="w-12 h-12 rounded-2xl bg-accent/10 flex items-center justify-center shrink-0">
                <c.icon size={22} className="text-accent" />
              </div>
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <h3 className="font-heading font-bold text-lg text-foreground">{c.title}</h3>
                  <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full font-button font-semibold">{c.level}</span>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed mb-3">{c.desc}</p>
                <ul className="grid grid-cols-2 gap-1 mb-3">
                  {c.topics.map((t) => (
                    <li key={t} className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <CheckCircle2 size={11} className="text-primary shrink-0" /> {t}
                    </li>
                  ))}
                </ul>
                <div className="flex items-center gap-3 pt-3 border-t border-border">
                  <span className="text-xs text-muted-foreground flex items-center gap-1"><Clock size={11} /> {c.duration}</span>
                  <a href="/book-repair" className="ml-auto text-xs font-semibold text-primary hover:underline font-button">Enroll Now →</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Who Is This For */}
    <section className="py-14 bg-secondary">
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-block bg-accent/10 text-accent text-xs font-semibold px-3 py-1.5 rounded-full mb-4 font-button uppercase tracking-wider">
              Who Can Join?
            </span>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-foreground mb-5 leading-tight">
              Training for <span className="text-primary">Everyone</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Whether you're a student, a professional, a business owner, or a retiree — our workshops meet you where you are.
            </p>
            {["Students & young adults", "Working professionals", "Small business owners", "Teachers & educators", "Senior citizens", "Government employees"].map((g) => (
              <div key={g} className="flex items-center gap-2.5 mb-2.5">
                <CheckCircle2 size={16} className="text-primary shrink-0" />
                <span className="text-sm text-foreground/80">{g}</span>
              </div>
            ))}
          </div>
          <div className="bg-foreground rounded-3xl p-7 sm:p-8">
            <h3 className="font-heading font-bold text-white text-xl mb-6 flex items-center gap-2">
              <Calendar size={18} className="text-accent" /> Next Intake
            </h3>
            <div className="space-y-4 mb-6">
              {[
                { title: "Computer Basics", date: "March 10, 2026", spots: "8 spots left" },
                { title: "Smartphone Mastery", date: "March 17, 2026", spots: "12 spots left" },
                { title: "Digital Literacy", date: "April 1, 2026", spots: "6 spots left" },
              ].map((s) => (
                <div key={s.title} className="flex items-start justify-between bg-white/5 border border-white/10 rounded-xl p-4">
                  <div>
                    <p className="text-white text-sm font-semibold">{s.title}</p>
                    <p className="text-white/50 text-xs mt-0.5">{s.date}</p>
                  </div>
                  <span className="text-xs text-accent font-semibold font-button shrink-0 ml-3">{s.spots}</span>
                </div>
              ))}
            </div>
            <a href="/book-repair" className="btn-accent w-full text-center text-sm py-3 block">Reserve Your Spot</a>
          </div>
        </div>
      </div>
    </section>
  </PageLayout>
);

export default Training;
