import React, { useState } from "react";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import ConsultingSection from "@/components/ConsultingSection";
import SolutionsSection from "@/components/SolutionsSection";
// import WhyChooseUs from "@/components/WhyChooseUsSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import ProcessSection from "@/components/ProcessSection";
import FAQSection from "@/components/FAQSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import ConsultationModal from "@/components/ConsultationModal";
import { ConsultationModalProvider } from "@/context/ConsultationModalContext";
import type { IndustryId } from "@/data/industries";

const LandingPage: React.FC = () => {
  // Shared so the navbar and footer can open a specific industry tab
  const [industry, setIndustry] = useState<IndustryId>("insurance");

  return (
    <ConsultationModalProvider>
      <div
        id="top"
        className="min-h-screen bg-white font-sans text-ink antialiased selection:bg-primary-200 selection:text-ink"
      >
        <Navbar onSelectIndustry={setIndustry} />
        <main>
          <HeroSection />
          <ServicesSection />
          <SolutionsSection active={industry} onChange={setIndustry} />
          {/* <WhyChooseUs /> */}
          
          <ConsultingSection /> 

          <TestimonialsSection />
          <ProcessSection />  
          <FAQSection />
          <CTASection />
        </main>
        <Footer onSelectIndustry={setIndustry} />
        <ConsultationModal />
      </div>
    </ConsultationModalProvider>
  );
};

export default LandingPage;
