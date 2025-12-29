import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ClientLogos from "@/components/ClientLogos";
import AboutSection from "@/components/AboutSection";
import StatsSection from "@/components/StatsSection";
import ServicesSection from "@/components/ServicesSection";
import AppsSection from "@/components/AppsSection";
import ProcessSection from "@/components/ProcessSection";
import PortfolioSection from "@/components/PortfolioSection";
// import TestimonialsSection from "@/components/TestimonialsSection";
//import Footer from "@/components/Footer";
import HomeMarqueeStrips from "@/components/HomeMarqueeStrips";
import OptimalResults from "@/components/OptimalResults";
import OurApps from "@/components/OurApps";
import AppBenefitsSection from "@/components/AppBenefitsSection";
import NGOPartnersShowcase from "@/components/NGOPartnersSection";
const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        
        {/* ✅ SPACE AFTER HERO */}
  <div className="h-2 md:h-2 " />

  {/* 🔜 THIS WILL BE YOUR MOVING STRIPS */}
       
       <HomeMarqueeStrips />
        <NGOPartnersShowcase />
        <AboutSection />
        <StatsSection />
        <ServicesSection />
        <AppsSection />
        <ProcessSection />
         <OptimalResults/>
        <PortfolioSection />
        
        {/* <TestimonialsSection /> */}
      </main>
      {/* <Footer /> */}
    </div>
  );
};

export default Index;
