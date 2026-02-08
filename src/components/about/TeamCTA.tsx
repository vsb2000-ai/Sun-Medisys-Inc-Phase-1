import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const TeamCTA = () => {
  return (
    <section className="py-16 md:py-20 bg-primary">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-extrabold text-primary-foreground mb-4">
          Ready to Partner with Us?
        </h2>
        <p className="text-primary-foreground/80 max-w-2xl mx-auto mb-8 text-lg">
          Whether you're a distributor, clinic owner, or healthcare
          professional — let's build something exceptional together.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Button
            size="lg"
            className="rounded-full px-8 bg-heading text-white hover:bg-heading/90 shadow-lg shadow-heading/25"
            asChild
          >
            <Link to="/contact">
              Get in Touch
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="rounded-full px-8 border-2 border-primary-foreground/40 text-primary-foreground bg-transparent hover:bg-primary-foreground/10"
            asChild
          >
            <Link to="/contact#inquiry">Request a Quote</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default TeamCTA;
