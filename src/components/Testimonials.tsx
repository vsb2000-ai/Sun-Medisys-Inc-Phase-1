import { Star, Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const Testimonials = () => {
  return (
    <section className="py-20 md:py-28 bg-heading">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <div className="inline-flex items-center gap-2 bg-secondary/20 border border-secondary/30 px-3 py-1 rounded-full mb-6">
              <span className="text-xs font-semibold tracking-wider text-secondary">TESTIMONIALS</span>
            </div>
            
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
              Trusted by<br />professionals
            </h2>
            
            <div className="flex items-center gap-2 mb-2">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-secondary text-secondary" />
                ))}
              </div>
              <span className="text-white/80 font-medium">4.9/5</span>
            </div>
            
            <p className="text-white/60 text-sm">
              Based on 150+ reviews on Google
            </p>
          </div>

          {/* Right - Testimonial Card */}
          <Card className="bg-white border-0 shadow-2xl">
            <CardContent className="p-8 md:p-10">
              {/* Quote Icon */}
              <div className="mb-6">
                <Quote className="h-10 w-10 text-secondary fill-secondary/20" />
              </div>

              {/* Testimonial Text */}
              <blockquote className="text-lg md:text-xl text-heading leading-relaxed mb-8">
                "Sun Medisys Inc equipment has completely transformed our 
                rehabilitation center. The build quality of the hallest is exceptional 
                and the patient's love it to start from 1. Their support team was 
                extremely helpful during our EMG evaluation."
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="h-14 w-14 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                  <span className="text-white font-bold text-lg">DA</span>
                </div>
                <div>
                  <div className="font-semibold text-heading">Dr. Ayush Verma</div>
                  <div className="text-sm text-muted-foreground">
                    Head PT, Dr. Verma Physio Rehab Centre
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
