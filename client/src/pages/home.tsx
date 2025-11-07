import { useState } from "react";
import HeroSection from "@/components/HeroSection";
import WaitlistDialog from "@/components/WaitlistDialog";
import Footer from "@/components/Footer";

export default function Home() {
  const [waitlistOpen, setWaitlistOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <HeroSection onJoinWaitlist={() => setWaitlistOpen(true)} />
      <Footer />
      <WaitlistDialog open={waitlistOpen} onOpenChange={setWaitlistOpen} />
    </div>
  );
}
