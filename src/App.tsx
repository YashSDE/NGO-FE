import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Routes, Route } from "react-router-dom";
import Virtualtour from "./pages/Virtualtour"
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
// import BackgroundVideo from "./components/ui/BackgroundVideo";
import WhatsAppFloating from "./components/WhatsAppFloating";
import AboutSection from "./components/AboutSection";
import ServicesSection from "./components/ServicesSection";
import PortfolioSection from "./components/PortfolioSection";
import StatsSection from "./components/StatsSection";
import ClientLogos from "./components/ClientLogos";
import OptimalResults from "./components/OptimalResults";
import Header from "./components/Header";
import Footer from "./components/Footer";
import AppDevelopment from "./pages/AppDevelopmet"
import NGOPartnersSection from "./components/NGOPartnersSection";


const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />

      {/* Global background + header */}
      {/* <BackgroundVideo /> */}
      <Header />

      {/* Routes (inside existing BrowserRouter from main.tsx) */}
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/about" element={<AboutSection />} />
        <Route path="/services/" element={<ServicesSection />} />
         <Route path="/services/app-development" element={<AppDevelopment />} />
        <Route path="/portfolio" element={<PortfolioSection />} />
        <Route path="/pricing" element={<StatsSection />} />
        {/* <Route path="/clients" element={<ClientLogos />} /> */}
         <Route path="/clients" element={<NGOPartnersSection />} />
        <Route path="/blogs" element={<OptimalResults />} />
        <Route path="*" element={<NotFound />} />
        <Route path="/portfolio/Virtualtour" element={<Virtualtour />} />
      </Routes>
        
        <Footer />
      {/* Global WhatsApp button (outside Routes) */}
      <WhatsAppFloating
  phone="919876543210"
  message="Hi! I need to enquire."
/>

    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
