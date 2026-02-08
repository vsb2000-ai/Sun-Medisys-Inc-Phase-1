import ceCertificate from "@/assets/certificates/ce-certificate.jpg";
import isoCertificate from "@/assets/certificates/iso-certificate.jpg";
import gmpCertificate from "@/assets/certificates/gmp-certificate.jpg";

const certificates = [
  {
    image: ceCertificate,
    title: "CE Certified",
    description: "European Conformity standards for safety and performance.",
  },
  {
    image: isoCertificate,
    title: "ISO 13485",
    description: "Quality Management System for medical device manufacturing.",
  },
  {
    image: gmpCertificate,
    title: "GMP Compliant",
    description: "Good Manufacturing Practice for consistent quality control.",
  },
];

const Certifications = () => {
  return (
    <section className="py-16 md:py-24 bg-muted">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-secondary/10 px-4 py-2 rounded-full mb-6">
            <span className="w-2 h-2 rounded-full bg-secondary" />
            <span className="font-semibold text-secondary text-xs tracking-wide">
              TRUST & COMPLIANCE
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-heading mb-4">
            Committed to{" "}
            <span className="text-primary italic">Quality Standards</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Our certifications reflect our dedication to manufacturing medical
            devices that meet the highest global standards.
          </p>
        </div>

        <div className="grid sm:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {certificates.map((cert, index) => (
            <div key={index} className="text-center">
              <div className="bg-card rounded-2xl border border-border/50 shadow-md overflow-hidden transition-all duration-300 hover:shadow-[0_8px_30px_rgba(33,185,242,0.15)]">
                <img
                  src={cert.image}
                  alt={`${cert.title} certificate`}
                  className="w-full h-auto object-contain"
                />
              </div>
              <h3 className="text-lg font-bold text-heading mt-5 mb-1">
                {cert.title}
              </h3>
              <p className="text-sm text-muted-foreground">
                {cert.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
