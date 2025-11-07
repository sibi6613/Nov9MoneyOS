import { motion } from "framer-motion";
import dashboardVisual from "@assets/generated_images/Financial_dashboard_with_net_worth_charts_a2335529.png";

interface FeatureCard {
  title: string;
  subtitle: string;
  visual: string;
  altText: string;
}

const features: FeatureCard[] = [
  {
    title: "Track your net worth.",
    subtitle: "All your bank accounts, credit cards, and investments in one place.",
    visual: dashboardVisual,
    altText: "Consolidated financial dashboard with net worth tracking",
  },
];

export default function FeaturesShowcase() {
  return (
    <section className="relative min-h-screen py-32 bg-background">
      <div className="max-w-7xl mx-auto px-8">
        <div className="space-y-32">
          {features.map((feature, index) => {
            const isEven = index % 2 === 0;
            
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, margin: "-100px" }}
                transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                className={`grid lg:grid-cols-2 gap-12 lg:gap-16 items-center ${
                  isEven ? "" : "lg:grid-flow-dense"
                }`}
                data-testid={`feature-card-${index}`}
              >
                {/* Text Content */}
                <div className={isEven ? "lg:order-1" : "lg:order-2"}>
                  <h3 className="text-4xl md:text-5xl lg:text-6xl font-light text-foreground mb-6 leading-tight">
                    {feature.title}
                  </h3>
                  <p className="text-xl md:text-2xl text-muted-foreground font-light leading-relaxed">
                    {feature.subtitle}
                  </p>
                </div>

                {/* Visual Card */}
                <div className={isEven ? "lg:order-2" : "lg:order-1"}>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className="relative rounded-2xl overflow-hidden backdrop-blur-xl bg-card/30 border border-card-border shadow-2xl group"
                  >
                    <div className="aspect-video overflow-hidden">
                      <motion.img
                        src={feature.visual}
                        alt={feature.altText}
                        className="w-full h-full object-cover"
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.5, ease: "easeOut" }}
                      />
                    </div>
                    
                    {/* Glass morphism overlay */}
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-chart-1/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
