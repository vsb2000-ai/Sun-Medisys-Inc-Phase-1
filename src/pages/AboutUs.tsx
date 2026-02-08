import Navbar from "@/components/Navbar";
import AboutHero from "@/components/about/AboutHero";
import InnovationPrecision from "@/components/about/InnovationPrecision";
import VisionMission from "@/components/about/VisionMission";
import RnDCycle from "@/components/about/RnDCycle";
import Certifications from "@/components/about/Certifications";
import TeamCTA from "@/components/about/TeamCTA";
import InquiryForm from "@/components/InquiryForm";
import Footer from "@/components/Footer";

const AboutUs = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <AboutHero />
        <InnovationPrecision />
        <VisionMission />
        <RnDCycle />
        <Certifications />
        <TeamCTA />
        <InquiryForm />
      </main>
      <Footer />
    </div>
  );
};

export default AboutUs;
