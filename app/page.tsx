import Hero from "@/components/Hero";
import ServiceCards from "@/components/ServiceCards";
import PricingSection from "@/components/PricingSection";
import ProcessSection from "@/components/ProcessSection";
import CtaBanner from "@/components/CtaBanner";

export default function Home() {
  return (
    <>
      <Hero />
      <ServiceCards />
      <PricingSection />
      <ProcessSection />
      <CtaBanner />
    </>
  );
}
