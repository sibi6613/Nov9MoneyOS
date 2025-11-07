import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import heroBackground from "@assets/generated_images/Dark_soundwave_data_visualization_background_b473419c.png";
import phoneMockup from "@assets/generated_images/Premium_3D_smartphone_mockup_render_7a9c40e3.png";

interface HeroSectionProps {
  onJoinWaitlist: () => void;
}

export default function HeroSection({ onJoinWaitlist }: HeroSectionProps) {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ 
          backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.3), rgba(0,0,0,0.6)), url(${heroBackground})`,
        }}
      />
      
      <div className="relative z-10 max-w-7xl mx-auto px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center lg:text-left"
          >
            <h1 
              className="text-6xl md:text-7xl lg:text-8xl font-bold text-white mb-6 tracking-tight"
              style={{ letterSpacing: "-0.02em" }}
            >
              Meet Mani.
            </h1>
            
            <p className="text-2xl md:text-3xl text-white/80 mb-12 font-light">
              Like Jarvis, but for your money.
            </p>
            
            <Button
              size="lg"
              onClick={onJoinWaitlist}
              className="text-lg px-10 py-7 rounded-full bg-primary hover:bg-primary backdrop-blur-lg border-2 border-primary-border shadow-2xl text-primary-foreground font-semibold transition-all duration-300 hover:scale-105 active:scale-95"
              data-testid="button-join-waitlist"
            >
              Join Early Access
            </Button>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="hidden lg:flex justify-center items-center"
          >
            <motion.img
              src={phoneMockup}
              alt="Mani app on smartphone"
              className="w-full max-w-md drop-shadow-2xl"
              animate={{
                y: [0, -20, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
