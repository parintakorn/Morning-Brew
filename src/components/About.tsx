import { motion } from "framer-motion";
import { Coffee, Award, ShieldCheck } from "lucide-react";

export default function About() {
  const highlights = [
    {
      icon: <Coffee className="w-6 h-6 text-[#C58940]" />,
      title: "100% Arabica",
      description: "Directly sourced specialty grade beans from premium micro-lots."
    },
    {
      icon: <Award className="w-6 h-6 text-[#C58940]" />,
      title: "Expert Roasters",
      description: "Artisan roasted to unlock complex tasting profiles and aromas."
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-[#C58940]" />,
      title: "Ethically Sourced",
      description: "Sustaining fair trade practices and support local farming families."
    }
  ];

  return (
    <section id="about" className="py-24 bg-[#FAF7F2] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Image Column */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-[#E8D9C4]/40 rounded-3xl -rotate-3 z-0" />
            <div className="relative rounded-2xl overflow-hidden shadow-xl border-4 border-[#FAF7F2] z-10 aspect-[4/3] sm:aspect-square md:aspect-[4/3] lg:aspect-square">
              <img
                src="/images/coffee_about.png"
                alt="Crafting artisan coffee at Morning Brew"
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-[#5C3D2E] text-[#FAF7F2] p-6 rounded-2xl shadow-lg hidden sm:block z-20 max-w-xs">
              <p className="font-serif text-2xl font-bold text-[#C58940]">Est. 2024</p>
              <p className="text-sm text-[#E8D9C4] mt-1">Crafting perfect morning rituals every single day.</p>
            </div>
          </motion.div>

          {/* Text Column */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col space-y-8"
          >
            <div>
              <span className="text-[#C58940] font-semibold tracking-wider text-sm uppercase">Our Story</span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#5C3D2E] mt-2 mb-6 leading-tight">
                Crafting Moments, One Bean at a Time.
              </h2>
              <p className="text-[#2D2D2D]/80 leading-relaxed font-light mb-6">
                At Morning Brew, we believe coffee is more than just a morning stimulant; it's a sacred ritual. Our passion takes us across the globe to discover unique coffee cherries, harvesting only the finest organic beans.
              </p>
              <p className="text-[#2D2D2D]/80 leading-relaxed font-light">
                Roasting in small, meticulous batches, we aim to deliver a sensory journey right to your cup. Every sip showcases the natural terroir and the love poured into its cultivation.
              </p>
            </div>

            {/* Icons list */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 border-t border-[#E8D9C4]">
              {highlights.map((item, idx) => (
                <div key={idx} className="flex flex-col items-start space-y-2">
                  <div className="p-2.5 bg-[#E8D9C4]/35 rounded-xl">
                    {item.icon}
                  </div>
                  <h3 className="font-semibold text-base text-[#5C3D2E]">{item.title}</h3>
                  <p className="text-xs text-[#2D2D2D]/70 leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
