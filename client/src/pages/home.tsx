import Navigation from "@/components/navigation";
import HeroSection from "@/components/hero-section";
import PremiumShowcase from "@/components/premium-showcase";
import MenuHighlights from "@/components/menu-highlights";
import OurStory from "@/components/our-story";
import AppDownload from "@/components/app-download";
import Testimonials from "@/components/testimonials";
import Gallery from "@/components/gallery";
import Contact from "@/components/contact";
import Footer from "@/components/footer";
import BackToTop from "@/components/back-to-top";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <HeroSection />
      <PremiumShowcase />
      <MenuHighlights />
      <OurStory />
      <AppDownload />
      <Testimonials />
      <Gallery />
      <Contact />
      <Footer />
      <BackToTop />
    </div>
  );
}
