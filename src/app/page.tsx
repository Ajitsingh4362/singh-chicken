import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import FeaturedMenu from "@/components/FeaturedMenu";
import WhyUs from "@/components/WhyUs";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import OrderBanner from "@/components/OrderBanner";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0D0D0D] overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <FeaturedMenu />
      <WhyUs />
      <OrderBanner />
      <Footer />
      <WhatsAppFloat />
    </main>
  );
}
