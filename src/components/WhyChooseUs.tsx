import { motion } from "framer-motion";
import { Sparkles, Heart, Smile } from "lucide-react";
import { staggerContainer, fadeUp } from "../lib/animations";

export default function WhyChooseUs() {
  const features = [
    {
      icon: <Sparkles className="w-8 h-8 text-[#C58940]" />,
      title: "Premium Coffee Beans",
      description: "We selectively partner with boutique growers. Every single bean undergoes standard sorting and quality roasting profiles."
    },
    {
      icon: <Heart className="w-8 h-8 text-[#C58940]" />,
      title: "Cozy Atmosphere",
      description: "Our cafes are curated with warmth, ergonomic wooden furniture, natural lighting, and peaceful soundscapes to ground you."
    },
    {
      icon: <Smile className="w-8 h-8 text-[#C58940]" />,
      title: "Friendly Staff",
      description: "Our certified baristas possess expert brewing knowledge and share a mutual goal: to brighten your day with a perfect cup."
    }
  ];

  return (
    <section className="py-24 bg-[#FAF7F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[#C58940] font-semibold tracking-wider text-sm uppercase">Why Choose Us</span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#5C3D2E] mt-2 mb-4">
            Uncompromising Excellence
          </h2>
          <p className="text-[#2D2D2D]/70 font-light">
            We pay attention to the smallest details to ensure your visit feels distinct and deeply satisfying.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={fadeUp}
              className="group bg-[#FAF7F2] p-8 rounded-2xl border border-[#E8D9C4]/40 shadow-sm hover:shadow-md transition-all duration-300 hover:border-[#C58940]/40 flex flex-col items-center text-center relative overflow-hidden"
            >
              {/* Subtle hover background highlight */}
              <div className="absolute inset-0 bg-[#E8D9C4]/10 scale-0 group-hover:scale-100 transition-transform duration-500 rounded-2xl origin-center z-0" />

              <div className="relative z-10 space-y-4">
                {/* Icon Container */}
                <div className="inline-flex p-4 bg-[#E8D9C4]/30 rounded-2xl text-[#C58940] group-hover:bg-[#5C3D2E] group-hover:text-[#E8D9C4] transition-all duration-300">
                  {feature.icon}
                </div>

                {/* Title */}
                <h3 className="font-serif text-xl font-bold text-[#5C3D2E]">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-[#2D2D2D]/70 text-sm font-light leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
