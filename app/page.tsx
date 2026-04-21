import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import LeadForm from "@/components/LeadForm";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Features />
      <LeadForm />
      <CTA />
      <Footer />
    </>
  );
}