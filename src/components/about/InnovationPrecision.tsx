import { Cpu, FlaskConical, Stethoscope } from "lucide-react";
import pcbImage from "@/assets/offerings/pcb-design.jpg";
import rndImage from "@/assets/offerings/rnd-excellence.jpg";
import clinicalImage from "@/assets/offerings/clinical-validation.jpg";

const InnovationPrecision = () => {
  return (
    <section id="innovation" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-secondary/10 px-4 py-2 rounded-full mb-6">
            <span className="w-2 h-2 rounded-full bg-secondary" />
            <span className="font-semibold text-secondary text-xs tracking-wide">
              WHAT WE DO
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-heading mb-4">
            Innovation &{" "}
            <span className="text-primary italic">Precision</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            From concept to clinic — we deliver comprehensive solutions across
            the entire medical device lifecycle.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl mx-auto">
          {/* Left - Large card with image */}
          <div className="relative rounded-2xl overflow-hidden md:row-span-2 min-h-[320px] md:min-h-0 group">
            <img
              src={pcbImage}
              alt="Advanced PCB Design & Device Manufacturing"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10" />
            <div className="relative h-full flex flex-col justify-between p-6 text-white">
              <h3 className="text-xl font-bold leading-tight max-w-[200px]">
                Advanced PCB Design & Device Manufacturing
              </h3>
              <p className="text-sm text-white/80 leading-relaxed">
                Custom PCB design and system architecture tailored for medical-grade performance and reliability.
              </p>
            </div>
          </div>

          {/* Middle Top - R&D card */}
          <div className="relative rounded-2xl overflow-hidden min-h-[200px] group">
            <img
              src={rndImage}
              alt="Domestic R&D Excellence"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="relative h-full flex flex-col items-center justify-end p-6 text-white text-center">
              <div className="h-11 w-11 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center mb-3">
                <FlaskConical className="h-5 w-5 text-white" />
              </div>
              <h3 className="text-base font-bold">Domestic R&D Excellence</h3>
            </div>
          </div>

          {/* Right - Key Achievement card */}
          <div className="rounded-2xl bg-primary text-primary-foreground p-6 flex flex-col justify-center md:row-span-2">
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="text-xs font-bold tracking-widest uppercase opacity-80">
                Key Achievement
              </span>
            </div>
            <p className="text-base md:text-lg font-semibold leading-relaxed">
              Where engineering excellence meets clinical expertise. Our in-house team combines decades of R&D and manufacturing experience to deliver devices that set new benchmarks in physiotherapy innovation.
            </p>
          </div>

          {/* Middle Bottom - Clinical Validation card */}
          <div className="relative rounded-2xl overflow-hidden min-h-[200px] group">
            <img
              src={clinicalImage}
              alt="Clinical Validation"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="relative h-full flex flex-col items-center justify-end p-6 text-white text-center">
              <div className="h-11 w-11 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center mb-3">
                <Stethoscope className="h-5 w-5 text-white" />
              </div>
              <h3 className="text-base font-bold">Clinical Validation</h3>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InnovationPrecision;
