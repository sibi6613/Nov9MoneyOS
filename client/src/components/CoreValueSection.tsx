import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Mic, Shield, Home } from "lucide-react";
import phoneMockup from "@assets/generated_images/Premium_3D_smartphone_mockup_render_7a9c40e3.png";

const valuePoints = [
  {
    icon: Mic,
    text: "Your own voice-powered financial partner. At your command. 24x7.",
    iconColor: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    icon: Shield,
    text: "Built with privacy at its core. Your data is yours. Period.",
    iconColor: "text-chart-3",
    bgColor: "bg-chart-3/10",
  },
  {
    icon: Home,
    text: "Your money deserves one home. Not 10 apps and a billion spreadsheets.",
    iconColor: "text-chart-1",
    bgColor: "bg-chart-1/10",
  },
];

export default function CoreValueSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observers = sectionRefs.current.map((ref, index) => {
      if (!ref) return null;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && entry.intersectionRatio > 0.5) {
              setActiveIndex(index);
            }
          });
        },
        {
          threshold: [0, 0.5, 1],
          rootMargin: "-10% 0px -10% 0px",
        }
      );

      observer.observe(ref);
      return observer;
    });

    return () => {
      observers.forEach((observer) => observer?.disconnect());
    };
  }, []);

  const ActiveIcon = valuePoints[activeIndex].icon;

  return (
    <section className="relative bg-background">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          <div className="relative">
            {valuePoints.map((point, index) => {
              const isActive = activeIndex === index;
              
              return (
                <div
                  key={index}
                  ref={(el) => (sectionRefs.current[index] = el)}
                  className="min-h-screen flex items-center py-32"
                  data-testid={`value-section-${index}`}
                >
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ 
                      opacity: isActive ? 1 : 0.15,
                      scale: isActive ? 1 : 0.95,
                    }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="w-full"
                  >
                    <p 
                      className="text-4xl md:text-5xl lg:text-6xl text-foreground font-light leading-tight"
                      data-testid={`value-point-${index}`}
                    >
                      {point.text}
                    </p>
                    
                    {/* Mobile icon display */}
                    <div className="lg:hidden mt-12 flex justify-center">
                      <div className={`w-24 h-24 rounded-full ${point.bgColor} backdrop-blur-sm flex items-center justify-center`}>
                        <motion.div
                          animate={isActive ? {
                            scale: [1, 1.15, 1],
                            opacity: [0.6, 1, 0.6],
                          } : {}}
                          transition={{
                            duration: 2,
                            repeat: isActive ? Infinity : 0,
                            ease: "easeInOut",
                          }}
                        >
                          <point.icon 
                            className={`w-12 h-12 ${point.iconColor}`} 
                            strokeWidth={1.5}
                          />
                        </motion.div>
                      </div>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>

          <div className="sticky top-24 hidden lg:flex justify-center items-start pt-32">
            <div className="relative">
              <motion.img
                src={phoneMockup}
                alt="Mani app features"
                className="w-full max-w-sm drop-shadow-2xl"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              />
              
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative w-32 h-32">
                  {valuePoints.map((point, index) => {
                    const Icon = point.icon;
                    const isActive = activeIndex === index;
                    
                    return (
                      <motion.div
                        key={index}
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ 
                          scale: isActive ? 1 : 0,
                          opacity: isActive ? 1 : 0,
                        }}
                        transition={{ duration: 0.4 }}
                        className={`absolute inset-0 w-32 h-32 rounded-full ${point.bgColor} backdrop-blur-sm flex items-center justify-center`}
                      >
                        <motion.div
                          animate={isActive ? {
                            scale: [1, 1.15, 1],
                            opacity: [0.6, 1, 0.6],
                          } : {}}
                          transition={{
                            duration: 2,
                            repeat: isActive ? Infinity : 0,
                            ease: "easeInOut",
                          }}
                        >
                          <Icon 
                            className={`w-16 h-16 ${point.iconColor}`} 
                            strokeWidth={1.5}
                          />
                        </motion.div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
