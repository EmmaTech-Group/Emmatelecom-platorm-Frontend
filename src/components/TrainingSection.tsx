import { GraduationCap } from "lucide-react";

const TrainingSection = () => {
  return (
    <section id="training" className="py-16 sm:py-24 bg-secondary">
      <div className="section-container text-center">
        <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-6">
          <GraduationCap className="text-accent" size={32} />
        </div>
        <h2 className="font-heading font-bold text-3xl sm:text-4xl text-foreground mb-4">
          Learn Digital Skills with Emma Telecom
        </h2>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
          From basic smartphone use to advanced computer skills — our workshops empower you to thrive in the digital world.
        </p>
        <a href="#" className="btn-accent text-base py-3 px-8 inline-block shadow-lg">
          Join a Workshop
        </a>
      </div>
    </section>
  );
};

export default TrainingSection;
