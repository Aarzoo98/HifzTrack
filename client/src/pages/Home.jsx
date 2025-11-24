// client/src/pages/Home.jsx
import HeroSection from "../components/Home/HeroSection";
import FeaturesSection from "../components/Home/FeaturesSection";
import AboutSection from "../components/Home/AboutSection";
import HowItWorks from "../components/Home/HowItWorks";
import WhyChoose from "../components/Home/WhyChoose";
import Testimonials from "../components/Home/Testimonials";
import ContactSection from "../components/Home/ContactSection";

export default function Home() {
  return (
    <div>
      <HeroSection />
      <FeaturesSection />
      <HowItWorks />
      <AboutSection />
      <WhyChoose />
      <Testimonials />
      <ContactSection />
    </div>
  );
}