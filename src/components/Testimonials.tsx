import { Star, Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const Testimonials = () => {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="text-muted-foreground font-medium">Trusted by Professionals</span>
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-secondary text-secondary" />
                ))}
              </div>
            </div>
            <p className="text-muted-foreground">
              Rated <span className="font-semibold text-heading">4.9/5</span> on Google by satisfied clients
            </p>
          </div>

          {/* Testimonial Card */}
          <Card className="relative bg-accent border-0">
            <CardContent className="p-8 md:p-12">
              {/* Quote Icon */}
              <div className="absolute top-6 left-6 md:top-8 md:left-8">
                <Quote className="h-12 w-12 text-primary/20" />
              </div>

              {/* Testimonial Text */}
              <blockquote className="relative z-10 text-xl md:text-2xl text-heading leading-relaxed mb-8 pt-8">
                "Sun Medisys has transformed our rehabilitation center with their 
                exceptional equipment. The build quality is outstanding, and their 
                after-sales support is truly world-class. We've seen significant 
                improvements in patient outcomes since switching to their products."
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="h-14 w-14 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-primary font-bold text-lg">RS</span>
                </div>
                <div>
                  <div className="font-semibold text-heading">Dr. Rajesh Sharma</div>
                  <div className="text-sm text-muted-foreground">
                    Chief Physiotherapist, Mumbai Rehabilitation Center
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
