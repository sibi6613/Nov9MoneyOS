import { useState } from "react";
import HeroSection from "@/components/HeroSection";
import CoreValueSection from "@/components/CoreValueSection";
import FeelingSection from "@/components/FeelingSection";
import FeaturesShowcase from "@/components/FeaturesShowcase";
import WaitlistDialog from "@/components/WaitlistDialog";
import Footer from "@/components/Footer";

export default function Home() {
  const [waitlistOpen, setWaitlistOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <HeroSection onJoinWaitlist={() => setWaitlistOpen(true)} />
      <CoreValueSection />
      <FeelingSection />
      <FeaturesShowcase />
      <Footer />
      <WaitlistDialog open={waitlistOpen} onOpenChange={setWaitlistOpen} />
    </div>
  );
}
