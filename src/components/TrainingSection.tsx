import { Link } from "react-router-dom";
import { GraduationCap, CheckCircle2, ArrowRight } from "lucide-react";

const courses = [
  "Smartphone & Mobile Mastery",
  "Computer Basics for Beginners",
  "Internet Safety & Online Privacy",
  "Digital Business Tools",
  "Social Media for Work",
  "Cloud Storage & Productivity",
];

const TrainingSection = () => {
  return (
    <section id="training" className="py-16 sm:py-24 bg-foreground relative overflow-hidden">
      {/* BG decoration */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-10 w-56 h-56 bg-accent/10 rounded-full blur-3xl" />

      <div className="section-container relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Text */}
          <div>
            <span className="inline-flex items-center gap-2 bg-accent/20 border border-accent/30 text-accent text-xs font-semibold px-3 py-1.5 rounded-full mb-6 font-button uppercase tracking-wider">
              <GraduationCap size={12} />
              Training Programs
            </span>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white leading-tight mb-5">
              Learn Digital Skills with{" "}
              <span className="text-primary">Emma Telecom</span>
            </h2>
            <p className="text-white/65 text-base leading-relaxed mb-8">
              From basic smartphone use to advanced computer skills — our hands-on workshops
              empower individuals, students, and professionals to thrive in the digital world.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/training" className="btn-accent text-sm py-3 px-7 flex items-center gap-2 shadow-xl shadow-accent/20">
                Join a Workshop <ArrowRight size={15} />
              </Link>
              <Link to="/contact" className="border-2 border-white/25 text-white hover:bg-white/10 transition-all rounded-full text-sm py-3 px-7 font-button font-medium">
                View Schedule
              </Link>
            </div>
          </div>

          {/* Right: Course list */}
          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 sm:p-8 backdrop-blur-sm">
            <h3 className="font-heading font-bold text-white text-lg mb-6 flex items-center gap-2">
              <GraduationCap size={20} className="text-accent" />
              Available Courses
            </h3>
            <ul className="space-y-3">
              {courses.map((course) => (
                <li key={course} className="flex items-center gap-3 group">
                  <CheckCircle2 size={18} className="text-primary shrink-0" />
                  <span className="text-white/75 text-sm group-hover:text-white transition-colors">{course}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 pt-6 border-t border-white/10 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center shrink-0">
                <GraduationCap size={18} className="text-white" />
              </div>
              <div>
                <p className="text-white text-sm font-semibold">Next workshop starts soon</p>
                <p className="text-white/50 text-xs">Limited seats available</p>
              </div>
              <Link to="/book-repair" className="ml-auto btn-primary text-xs py-2 px-4 shrink-0">
                Reserve Spot
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrainingSection;
