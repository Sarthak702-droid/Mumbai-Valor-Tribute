import Header from "@/components/layout/Header";
import HeroSection from "@/components/sections/HeroSection";
import WallOfHeroes from "@/components/sections/WallOfHeroes";
import EventTimeline from "@/components/sections/EventTimeline";
import PhotoGallery from "@/components/sections/PhotoGallery";
import GratitudeSection from "@/components/sections/GratitudeSection";
import Footer from "@/components/layout/Footer";
import InteractiveMemorial from "@/components/sections/InteractiveMemorial";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background/80 backdrop-blur-sm">
      <Header />
      <main className="flex-grow">
        <HeroSection />
        <WallOfHeroes />
        <EventTimeline />
        <PhotoGallery />
        <InteractiveMemorial />
        <GratitudeSection />
      </main>
      <Footer />
    </div>
  );
}