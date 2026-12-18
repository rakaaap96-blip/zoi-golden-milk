import Benefits from "@/components/Benefits";
import CatalogSection from "@/components/CatalogSection";
import FaqAccordion from "@/components/FaqAccordion";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Ingredients from "@/components/Ingredients";
import Navbar from "@/components/Navbar";
import ServingGuide from "@/components/ServingGuide";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Benefits />
        <Ingredients />
        <CatalogSection />
        <ServingGuide />
        <FaqAccordion />
      </main>
      <Footer />
    </>
  );
}
