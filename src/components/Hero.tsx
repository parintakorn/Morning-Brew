import { motion } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import { fadeIn, fadeUp } from "../lib/animations";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-[#5C3D2E]"
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/hero_coffee.png"
          alt="Morning Brew Interior"
          className="w-full h-full object-cover opacity-35 transform scale-105 filter blur-[2px]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#5C3D2E] via-transparent to-[#5C3D2E]/80" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-[#FAF7F2]">
        <motion.span
          variants={fadeIn}
          initial="hidden"
          animate="visible"
          className="inline-block text-[#E8D9C4] font-semibold tracking-widest text-sm uppercase mb-4 px-4 py-1.5 rounded-full border border-[#E8D9C4]/30 bg-[#5C3D2E]/60 backdrop-blur-xs"
        >
          Welcome to Morning Brew
        </motion.span>

        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6 leading-tight max-w-4xl mx-auto"
        >
          Every Cup Begins with a <span className="text-[#C58940] italic">Great Bean</span>.
        </motion.h1>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="text-lg sm:text-xl text-[#E8D9C4]/90 max-w-2xl mx-auto mb-10 font-light leading-relaxed"
        >
          Experience handcrafted specialty coffee sourced from sustainable single-origin farms, roasted locally to perfection for your perfect morning ritual.
        </motion.p>

        {/* Call to Actions */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#contact"
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-[#C58940] hover:bg-[#C58940]/90 text-[#FAF7F2] px-8 py-4 rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group"
          >
            Order Now
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="#menu"
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-[#FAF7F2]/10 hover:bg-[#FAF7F2]/20 border border-[#FAF7F2]/30 backdrop-blur-md text-[#FAF7F2] px-8 py-4 rounded-2xl font-semibold transition-all duration-300 hover:-translate-y-1"
          >
            View Menu
          </a>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 10 }}
        transition={{
          repeat: Infinity,
          repeatType: "reverse",
          duration: 1.5,
          ease: "easeInOut",
        }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 flex flex-col items-center gap-1 cursor-pointer"
        onClick={() => {
          document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
        }}
      >
        <span className="text-xs text-[#E8D9C4]/70 uppercase tracking-widest font-medium">Scroll</span>
        <ArrowDown className="w-4 h-4 text-[#C58940]" />
      </motion.div>
    </section>
  );
}
