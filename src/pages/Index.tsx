import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ServiceGrid from "@/components/ServiceGrid";
import PromoBanner from "@/components/PromoBanner";
import Testimonials from "@/components/Testimonials";
import TrainingSection from "@/components/TrainingSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <ServiceGrid />
        <PromoBanner />
        <Testimonials />
        <TrainingSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
