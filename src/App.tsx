// import { Toaster } from "@/components/ui/toaster";
// import { Toaster as Sonner } from "@/components/ui/sonner";
// import { TooltipProvider } from "@/components/ui/tooltip";
// import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
// import { Routes, Route } from "react-router-dom";

// import Index from "./pages/Index";
// import NotFound from "./pages/NotFound";
// import BackgroundVideo from "./components/ui/BackgroundVideo";
// import WhatsAppFloating from "./components/WhatsAppFloating";

// // import BackgroundVideo from "./components/ui/BackgroundVideo";
// import AboutSection from "./components/AboutSection";
// import ServicesSection from "./components/ServicesSection";
// import PortfolioSection from "./components/PortfolioSection";
// import StatsSection from "./components/StatsSection";
// import ClientLogos from "./components/ClientLogos";
// import OptimalResults from "./components/OptimalResults";
// import Header from "./components/Header";


// const queryClient = new QueryClient();

// const App = () => (
//   <QueryClientProvider client={queryClient}>
//     <TooltipProvider>
//       <Toaster />
//       <Sonner />
//       <BackgroundVideo />

//       <BrowserRouter>         
//         <Routes>
//           <Route path="/" element={<Index />} />
//           {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
//           <Route path="*" element={<NotFound />} />
//         </Routes>

//         {/* ✅ Global WhatsApp Button (MUST be outside Routes) */}
//         <WhatsAppFloating />
//        </BrowserRouter> 
//       {/* <BackgroundVideo /> */}

//       {/* Put Header inside router context (main.tsx has BrowserRouter) */}
//       <Header />

//       <Routes>
//         <Route path="/" element={<Index />} />
//         <Route path="/about" element={<AboutSection />} />
//         <Route path="/services" element={<ServicesSection />} />
//         <Route path="/portfolio" element={<PortfolioSection />} />
//         <Route path="/pricing" element={<StatsSection />} />
//         <Route path="/clients" element={<ClientLogos />} />
//         <Route path="/blogs" element={<OptimalResults />} />

//         {/* catch-all */}
//         <Route path="*" element={<NotFound />} />
//       </Routes>
//     </TooltipProvider>
//   </QueryClientProvider>
// );

// export default App;


import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Routes, Route } from "react-router-dom";

import Index from "./pages/Index";
import NotFound from "./pages/NotFound";

import BackgroundVideo from "./components/ui/BackgroundVideo";
import WhatsAppFloating from "./components/WhatsAppFloating";
import Header from "./components/Header";

import AboutSection from "./components/AboutSection";
import ServicesSection from "./components/ServicesSection";
import PortfolioSection from "./components/PortfolioSection";
import StatsSection from "./components/StatsSection";
import ClientLogos from "./components/ClientLogos";
import OptimalResults from "./components/OptimalResults";
import Header from "./components/Header";
import AppDevelopment from "./pages/AppDevelopmet"


const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />

      {/* Global background + header */}
      <BackgroundVideo />
      <Header />

      {/* Routes (inside existing BrowserRouter from main.tsx) */}
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/about" element={<AboutSection />} />
        <Route path="/services/" element={<ServicesSection />} />
         <Route path="/services/app-development" element={<AppDevelopment />} />
        <Route path="/portfolio" element={<PortfolioSection />} />
        <Route path="/pricing" element={<StatsSection />} />
        <Route path="/clients" element={<ClientLogos />} />
        <Route path="/blogs" element={<OptimalResults />} />
        <Route path="*" element={<NotFound />} />
      </Routes>

      {/* Global WhatsApp button (outside Routes) */}
      <WhatsAppFloating />
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
