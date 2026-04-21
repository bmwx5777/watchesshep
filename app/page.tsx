import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/home/HeroSection";
import FeaturedWatches from "@/components/home/FeaturedWatches";
import TrustSection from "@/components/home/TrustSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f8f5f0] text-[#111111]">
      <Header />
      <HeroSection />
      <FeaturedWatches />
      <TrustSection />
      <Footer />
    </main>
  );
}