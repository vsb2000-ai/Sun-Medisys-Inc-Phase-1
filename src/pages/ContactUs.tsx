import Navbar from "@/components/Navbar";
import GetInTouch from "@/components/contact/GetInTouch";
import ConnectAndDiscover from "@/components/contact/ConnectAndDiscover";
import MapView from "@/components/contact/MapView";
import InquiryForm from "@/components/InquiryForm";
import Footer from "@/components/Footer";

const ContactUs = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <GetInTouch />
        <ConnectAndDiscover />
        <MapView />
        <InquiryForm />
      </main>
      <Footer />
    </div>
  );
};

export default ContactUs;
