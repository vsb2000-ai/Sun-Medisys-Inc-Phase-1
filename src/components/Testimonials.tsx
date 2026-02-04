import { ChevronLeft, ChevronRight, User } from "lucide-react";
import { useState } from "react";

const testimonials = [
  {
    quote: "Sun Medisys Inc's equipment has completely transformed our rehabilitation center. The build quality of the tables is exceptional and our patients love the comfort. Their support team was instrumental during our clinic's expansion.",
    author: "Dr. Sarah Jenkins",
    role: "Head Physiotherapist, Apex Sport Rehab",
  },
  {
    quote: "Working with Sun Medisys has improved our operational efficiency in ways we didn't expect. The equipment is intuitive, the quality feels premium, and the support team responds quickly whenever we need assistance.",
    author: "Dr. Michael Chen",
    role: "Clinical Director, Wellness Medical Center",
  },
  {
    quote: "The durability and precision of Sun Medisys products have exceeded our expectations. Our patients consistently comment on the comfort and quality of the equipment.",
    author: "Dr. Emily Roberts",
    role: "Owner, Premier Physical Therapy",
  },
];

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const current = testimonials[currentIndex];

  return (
    <section className="py-16 md:py-24 bg-muted">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Side - Header */}
          <div>
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-secondary/30 bg-secondary/5 mb-6">
              <span className="w-2 h-2 rounded-full bg-secondary"></span>
              <span className="text-sm font-medium text-secondary">SUCCESS STORIES</span>
            </div>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-heading mb-6 leading-tight">
              What our users are<br />saying
            </h2>

            <p className="text-muted-foreground text-lg leading-relaxed max-w-md">
              Our products have delivered consistent and measurable improvements for professionals across various industries.
            </p>
          </div>

          {/* Right Side - Testimonial Card */}
          <div className="bg-background rounded-2xl p-8 md:p-10 shadow-sm">
            {/* Quote Icon */}
            <div className="mb-6">
              <span className="text-6xl font-serif text-muted-foreground/20 leading-none">"</span>
            </div>

            {/* Testimonial Text */}
            <blockquote className="text-muted-foreground text-lg leading-relaxed mb-8">
              "{current.quote}"
            </blockquote>

            {/* Author and Navigation Row */}
            <div className="flex items-center justify-between">
              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-full bg-muted flex items-center justify-center overflow-hidden">
                  <User className="h-6 w-6 text-muted-foreground" />
                </div>
                <div>
                  <div className="font-semibold text-heading">{current.author}</div>
                  <div className="text-sm text-muted-foreground">{current.role}</div>
                </div>
              </div>

              {/* Navigation Arrows */}
              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrev}
                  className="h-10 w-10 rounded-full border border-border bg-background flex items-center justify-center text-muted-foreground hover:text-heading hover:border-primary transition-colors"
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  onClick={handleNext}
                  className="h-10 w-10 rounded-full bg-secondary text-white flex items-center justify-center hover:bg-secondary/90 transition-colors"
                  aria-label="Next testimonial"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
