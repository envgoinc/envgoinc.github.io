import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { HashRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Index from "./pages/Index";
// import Defence from "./pages/Defence";
// import Transportation from "./pages/Transportation";
// import Recreation from "./pages/Recreation";
// import Technology from "./pages/Technology";
// import About from "./pages/About";
// import News from "./pages/News";
// import NewsArticle from "./pages/NewsArticle";
// import Contact from "./pages/Contact";
// import NotFound from "./pages/NotFound";
// import PrivacyPolicy from "./pages/PrivacyPolicy";
// import TermsOfUse from "./pages/TermsOfUse";
// import Disclaimer from "./pages/Disclaimer";

import PalmBeach from "./data/03_12_26"
import TorontoBoatShow from "./data/02_11_26";
import TIBS2026 from "./data/01_13_26";
import SeedRound from  "./data/06_10_25";
import NV1Feature from "./data/08_26_24"
import DesignovaPartnership from "./data/08_02_24";
import MaRS from "./data/05_30_24";
import SDTCFunding from "./data/05_18_24";
import ACStudio from "./data/05_09_23";
import DefenceExpansion from "./data/04_21_26"
import ScrollToTop from "@/components/ScrollToTop";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <HashRouter>
        {/* <Navbar /> */}
        <ScrollToTop />

        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/defence" element={<Index />} />

          <Route path="/transportation" element={<Index />} />

          <Route path="/recreation" element={<Index />} />

          <Route path="/technology" element={<Index />} />

          <Route path="/about" element={<Index />} />

          <Route path="/news" element={<Index />} />

          <Route path="/news/:slug" element={<Index />} />

          <Route path="/contact" element={<Index />} />

          <Route path="/privacy-policy" element={<Index />} />

          <Route path="/terms-of-use" element={<Index />} />

          <Route path="/disclaimer" element={<Index />} />

          {/* <Route path="*" element={<NotFound />} /> */}
        </Routes>
        {/* <Footer /> */}
      </HashRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;