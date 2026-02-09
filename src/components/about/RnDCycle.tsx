import { Search, Compass, TestTubeDiagonal, CheckCircle2, ChevronDown } from "lucide-react";
const steps = [{
  icon: Search,
  title: "Conceptualization & Research",
  description: "Our R&D begins with a deep dive into market needs and technological possibilities. We conduct extensive research to identify gaps and opportunities, laying the groundwork for innovative solutions."
}, {
  icon: Compass,
  title: "Prototyping & Simulation",
  description: "We transform concepts into tangible prototypes using advanced simulation tools. This phase involves rigorous testing and refinement to ensure designs meet functional and safety requirements."
}, {
  icon: TestTubeDiagonal,
  title: "Iterative Clinical Testing",
  description: "Prototypes undergo iterative clinical testing in real-world settings. Feedback from healthcare professionals drives continuous improvements, ensuring our devices meet clinical demands."
}, {
  icon: CheckCircle2,
  title: "Final Performance Validation",
  description: "Final products undergo rigorous performance validation to confirm they meet all specifications and regulatory standards. This ensures reliability and effectiveness in clinical use."
}];
const RnDCycle = () => {
  return <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-secondary/10 px-4 py-2 rounded-full mb-6">
            <span className="w-2 h-2 rounded-full bg-secondary" />
            <span className="font-semibold text-secondary text-xs tracking-wide">
              OUR PROCESS
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-heading mb-4">
            Precision Through Innovation:{" "}
            <span className="text-primary italic">Our R&D Cycle</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A rigorous, four-phase development process that transforms ideas
            into market-ready medical devices.
          </p>
        </div>

        {/* Vertical list layout */}
        <div className="max-w-3xl mx-auto">
          <div>
            {steps.map((step, index) => {
            const IconComp = step.icon;
            const isLast = index === steps.length - 1;
            return <div key={index}>
                  <div className="flex gap-5 py-6">
                    <div className="relative flex-shrink-0 w-5 flex flex-col items-center">
                      <IconComp className="h-5 w-5 text-muted-foreground flex-shrink-0 mt-1" />
                      {!isLast && (
                        <div className="w-px flex-1 bg-[#929292] mt-2" />
                      )}
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-heading mb-2">
                        {step.title}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                  {!isLast && <div className="flex gap-5">
                      <div className="flex-shrink-0 w-5 flex justify-center">
                        <ChevronDown className="h-5 w-5 text-[#929292]" />
                      </div>
                    </div>}
                </div>;
          })}
          </div>
        </div>
      </div>
    </section>;
};
export default RnDCycle;