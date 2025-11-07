import { motion } from "framer-motion";

export default function FeelingSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-background py-32">
      <div className="max-w-5xl mx-auto px-8">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-100px" }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-center text-foreground font-light leading-tight"
          data-testid="feeling-quote"
        >
          "We didn't plan to build a fintech product. We just wanted to stop feeling lost every month."
        </motion.p>
      </div>
    </section>
  );
}
