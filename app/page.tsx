import SiteHeader from "@/components/SiteHeader";
import Hero from "@/components/Hero";
import PathsSection from "@/components/PathsSection";
import ServicesSection from "@/components/ServicesSection";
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
        <PathsSection />
        <ServicesSection />
        <PartnersSection />
        <IndustriesSection />
        <HowWeWork />
        <NeedsQuiz />
        <AboutSection />
        <FounderSection />
        <OpenRoles />
        <FaqSection />
        <ContactSection />
      </main>
      <SiteFooter />
      <WhatsAppButton />
    </>
  );
}
