import Navbar from "@/components/common/navbar/navbar";
import HeroSection from "@/components/home/hero-section";
import FeaturesSection from "@/components/home/features-section";
import PricingSection from "@/components/pricing/pricing-section";
import Footer from "@/components/common/footer/footer";
import DashboardPreviewSection from "@/components/dashboard-preview/dashboard-preview-section";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <DashboardPreviewSection />
      <PricingSection />
      <Footer />
    </>
  );
}