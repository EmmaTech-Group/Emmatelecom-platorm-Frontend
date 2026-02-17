import { Star } from "lucide-react";

const reviews = [
  {
    name: "Amina K.",
    location: "Douala, Cameroon",
    text: "Emma Telecom fixed my cracked screen in under an hour. Professional service and very affordable!",
    stars: 5,
  },
  {
    name: "Jean-Pierre M.",
    location: "Yaoundé, Cameroon",
    text: "The internet setup team was amazing. My home Wi-Fi has never been faster. Highly recommended!",
    stars: 5,
  },
  {
    name: "Grace O.",
    location: "Bamenda, Cameroon",
    text: "I enrolled in the digital skills workshop and now I can navigate my laptop confidently. Thank you Emma Telecom!",
    stars: 4,
  },
  {
    name: "David T.",
    location: "Buea, Cameroon",
    text: "Brought in my laptop with a virus — they cleaned it up and it runs like new. Great customer service!",
    stars: 5,
  },
];

const Testimonials = () => {
  return (
    <section className="py-16 sm:py-24 bg-background">
      <div className="section-container">
        <div className="text-center mb-12">
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-foreground mb-4">
            What Our Customers Say
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Trusted by thousands across Cameroon.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((review) => (
            <div key={review.name} className="service-card">
              <div className="flex gap-0.5 mb-3">
                {Array.from({ length: review.stars }).map((_, i) => (
                  <Star key={i} size={16} className="fill-accent text-accent" />
                ))}
              </div>
              <p className="text-foreground/80 text-sm leading-relaxed mb-4">
                "{review.text}"
              </p>
              <div>
                <p className="font-heading font-semibold text-sm text-foreground">{review.name}</p>
                <p className="text-muted-foreground text-xs">{review.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
