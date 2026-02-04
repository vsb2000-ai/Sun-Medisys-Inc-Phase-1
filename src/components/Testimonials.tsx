import { Star, User } from "lucide-react";

const Testimonials = () => {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Main Container with rounded corners and blue background */}
        <div className="bg-primary rounded-3xl p-8 md:p-12 lg:p-16">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left Side - Header */}
            <div className="text-white">
              <p className="text-white/80 font-medium tracking-wide uppercase text-sm mb-4">
                SUCCESS STORIES
              </p>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
                Trusted by<br />professionals
              </h2>
              
              {/* Stars */}
              <div className="flex gap-1 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-6 w-6 fill-white text-white" />
                ))}
              </div>
              
              <p className="text-white/90">
                Rated <span className="font-semibold">4.9/5</span> on Google Listings
              </p>
            </div>

            {/* Right Side - Testimonial Card */}
            <div className="bg-white rounded-2xl p-6 md:p-8 lg:p-10">
              {/* Quote Icon */}
              <div className="mb-6">
                <svg 
                  viewBox="0 0 40 32" 
                  className="h-10 w-12 text-primary/30"
                  fill="currentColor"
                >
                  <path d="M0 20.8C0 9.6 7.2 2.4 18.4 0l1.6 4.8C12.8 6.4 9.6 10.4 9.6 14.4c0 1.6 0.8 2.4 2.4 2.4h4.8c2.4 0 4.8 2.4 4.8 4.8v4.8c0 2.4-2.4 4.8-4.8 4.8H4.8C2.4 31.2 0 28.8 0 26.4V20.8z" />
                </svg>
              </div>

              {/* Testimonial Text */}
              <blockquote className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8 italic">
                "Sun Medisys Inc's equipment has completely transformed our 
                rehabilitation center. The build quality of the tables is exceptional 
                and our patients love the comfort. Their support team was 
                instrumental during our clinic's expansion
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-4">
                {/* Profile Icon - Simple User SVG placeholder */}
                <div className="h-14 w-14 rounded-full bg-muted flex items-center justify-center overflow-hidden">
                  <User className="h-8 w-8 text-muted-foreground" />
                </div>
                <div>
                  <div className="font-semibold text-heading">Dr. Sarah Jenkins</div>
                  <div className="text-sm text-muted-foreground">
                    Head Physiotherapist, Apex Sport Rehab
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
