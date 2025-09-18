import { motion, useScroll, useSpring, useTransform } from "framer-motion";

const ParallaxBackground = () => {
  const { scrollYProgress } = useScroll();
  const x = useSpring(scrollYProgress, { damping: 50 });
  const mountain3Y = useTransform(x, [0, 0.5], ["0%", "70%"]);
  const planetsX = useTransform(x, [0, 0.5], ["0%", "-20%"]);
  const mountain2Y = useTransform(x, [0, 0.5], ["0%", "30%"]);
  const mountain1Y = useTransform(x, [0, 0.5], ["0%", "0%"]);

  return (
    <section className="absolute inset-0 bg-black/40">
      <div className="relative h-screen overflow-y-hidden">
        {/* Background Sky - Fallback gradient */}
        <div className="absolute inset-0 w-full h-screen -z-50 bg-gradient-to-b from-primary to-midnight" />
        
        {/* Mountain Layer 3 - Fallback gradient */}
        <motion.div
          className="absolute inset-0 -z-40 bg-gradient-to-b from-storm/30 to-indigo/50"
          style={{ y: mountain3Y }}
        />
        
        {/* Planets - Fallback gradient */}
        <motion.div
          className="absolute inset-0 -z-30 bg-gradient-to-b from-royal/20 to-lavender/30"
          style={{ x: planetsX }}
        />
        
        {/* Mountain Layer 2 - Fallback gradient */}
        <motion.div
          className="absolute inset-0 -z-20 bg-gradient-to-b from-aqua/20 to-mint/30"
          style={{ y: mountain2Y }}
        />
        
        {/* Mountain Layer 1 - Fallback gradient */}
        <motion.div
          className="absolute inset-0 -z-10 bg-gradient-to-b from-coral/20 to-orange/30"
          style={{ y: mountain1Y }}
        />
      </div>
    </section>
  );
};

export default ParallaxBackground;