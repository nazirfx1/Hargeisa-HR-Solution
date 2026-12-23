import SiteHeader from "@/components/SiteHeader";
import Hero from "@/components/Hero";
import ServicesSection from "@/components/ServicesSection";
import SectionDivider from "@/components/SectionDivider";
import PartnersSection from "@/components/PartnersSection";
import IndustriesSection from "@/components/IndustriesSection";
import HowWeWork from "@/components/HowWeWork";
import NeedsQuiz from "@/components/NeedsQuiz";
import AboutSection from "@/components/AboutSection";
import FounderSection from "@/components/FounderSection";
import OpenRoles from "@/components/OpenRoles";
import FaqSection from "@/components/FaqSection";
import ContactSection from "@/components/ContactSection";
import SiteFooter from "@/components/SiteFooter";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <SectionDivider />
        <AboutSection />
        <ServicesSection />
        <PartnersSection />
        <FounderSection />
        <IndustriesSection />
        <HowWeWork />
        <NeedsQuiz />
        <OpenRoles />
        <FaqSection />
        <ContactSection />
      </main>
      <SiteFooter />
      <WhatsAppButton />
    </>
  );
}
