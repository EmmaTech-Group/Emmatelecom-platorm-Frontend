import { Star, Quote } from "lucide-react";

const reviews = [
  {
    name: "Amina K.",
    location: "Douala, Cameroon",
    text: "Emma Telecom fixed my cracked screen in under an hour. Professional service and very affordable. I'll definitely be back!",
    stars: 5,
    service: "Screen Repair",
  },
  {
    name: "Jean-Pierre M.",
    location: "Yaoundé, Cameroon",
    text: "The internet setup team was amazing. My home Wi-Fi has never been faster. They configured everything perfectly.",
    stars: 5,
    service: "Internet Setup",
  },
  {
    name: "Grace O.",
    location: "Bamenda, Cameroon",
    text: "I enrolled in the digital skills workshop and now I can navigate my laptop confidently. Thank you Emma Telecom!",
    stars: 5,
    service: "Training Workshop",
  },
  {
    name: "David T.",
    location: "Buea, Cameroon",
    text: "Brought in my laptop with a nasty virus — they cleaned it up and it runs like new. Great customer service and fast turnaround!",
    stars: 5,
    service: "Virus Removal",
  },
];

const Testimonials = () => {
  return (
    <section className="py-16 sm:py-24 bg-background">
      <div className="section-container">
        <div className="text-center mb-14">
          <span className="inline-block bg-accent/10 text-accent text-xs font-semibold px-3 py-1.5 rounded-full mb-4 font-button uppercase tracking-wider">
            Customer Reviews
          </span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-foreground mb-4">
            What Our Customers Say
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg max-w-xl mx-auto">
            Trusted by thousands across Cameroon. Here's what real customers think.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {reviews.map((review) => (
            <div
              key={review.name}
              className="bg-card border border-border rounded-2xl p-6 flex flex-col shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 relative overflow-hidden group"
            >
              {/* Quote icon watermark */}
              <Quote
                size={48}
                className="absolute top-4 right-4 text-muted/30 group-hover:text-primary/10 transition-colors"
                fill="currentColor"
              />

              {/* Stars */}
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: review.stars }).map((_, i) => (
                  <Star key={i} size={14} className="fill-accent text-accent" />
                ))}
              </div>

              {/* Review text */}
              <p className="text-foreground/75 text-sm leading-relaxed mb-5 flex-1">
                "{review.text}"
              </p>

              {/* Service tag */}
              <span className="inline-block text-xs font-semibold bg-primary/8 text-primary px-2.5 py-1 rounded-full mb-4 font-button w-fit">
                {review.service}
              </span>

              {/* Author */}
              <div className="border-t border-border pt-4 flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center shrink-0">
                  <span className="text-white text-xs font-bold font-heading">
                    {review.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="font-heading font-bold text-sm text-foreground">{review.name}</p>
                  <p className="text-muted-foreground text-xs">{review.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust bar */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-8 text-center">
          {[
            { num: "5,000+", label: "Happy Customers" },
            { num: "4.9 ★", label: "Average Rating" },
            { num: "90 Days", label: "Repair Warranty" },
            { num: "Same Day", label: "Most Repairs" },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col items-center">
              <span className="font-heading font-extrabold text-2xl sm:text-3xl text-primary">{stat.num}</span>
              <span className="text-muted-foreground text-xs sm:text-sm mt-0.5">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
