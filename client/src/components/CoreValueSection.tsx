import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Mic, Shield, Layers } from "lucide-react";
import phoneMockup from "@assets/generated_images/Premium_3D_smartphone_mockup_render_7a9c40e3.png";

const valuePoints = [
  {
    icon: Mic,
    text: "Your own voice-powered financial partner. At your command. 24x7.",
    iconColor: "text-primary",
  },
  {
    icon: Shield,
    text: "Built with privacy at its core. Your data is yours. Period.",
    iconColor: "text-chart-3",
  },
  {
    icon: Layers,
    text: "Your money deserves one home. Not 10 apps and a billion spreadsheets.",
    iconColor: "text-chart-1",
  },
];

export default function CoreValueSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const phoneY = useTransform(scrollYProgress, [0, 0.3], [100, 0]);
  const phoneOpacity = useTransform(scrollYProgress, [0, 0.2], [0, 1]);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen py-32 bg-background"
    >
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div className="space-y-24 lg:space-y-32">
            {valuePoints.map((point, index) => {
              const delay = index * 0.2;
              const Icon = point.icon;
              
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, margin: "-100px" }}
                  transition={{ duration: 0.8, delay, ease: "easeOut" }}
                  className="flex items-start gap-6"
                  data-testid={`value-point-${index}`}
                >
                  <div className={`flex-shrink-0 w-16 h-16 rounded-2xl bg-card border border-card-border flex items-center justify-center ${point.iconColor}`}>
                    <Icon className="w-8 h-8" strokeWidth={1.5} />
                  </div>
                  
                  <div className="flex-1 pt-2">
                    <p className="text-2xl md:text-3xl text-foreground font-light leading-relaxed">
                      {point.text}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <motion.div
            style={{ y: phoneY, opacity: phoneOpacity }}
            className="sticky top-24 hidden lg:flex justify-center items-start"
          >
            <div className="relative">
              <motion.img
                src={phoneMockup}
                alt="Mani app features"
                className="w-full max-w-sm drop-shadow-2xl"
              />
              
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: false }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="w-24 h-24 rounded-full bg-primary/20 backdrop-blur-sm flex items-center justify-center"
                >
                  <motion.div
                    animate={{
                      scale: [1, 1.2, 1],
                      opacity: [0.5, 1, 0.5],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    <Mic className="w-12 h-12 text-primary" />
                  </motion.div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
