import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { staggerContainer, fadeUp } from "../lib/animations";

export default function Reviews() {
  const testimonials = [
    {
      name: "Sophia Carter",
      role: "Local Food Critic",
      rating: 5,
      comment: "Absolutely the best Latte art and flavor balance in town. The coffee beans here are roasted to perfection. The cozy wooden chairs make it the perfect spot to get work done.",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80"
    },
    {
      name: "Daniel Harris",
      role: "Freelance Designer",
      rating: 5,
      comment: "Morning Brew is my second office. Incredible atmosphere, friendly baristas, and their Signature Espresso is consistently rich and smooth. HIGHLY recommended!",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80"
    },
    {
      name: "Elena Rostova",
      role: "Coffee Enthusiast",
      rating: 5,
      comment: "A beautiful space with top-tier service. I ordered the Classic Cappuccino, and it has that authentic Italian milk-to-foam proportion. They really know their coffee.",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&h=150&q=80"
    }
  ];

  return (
    <section id="reviews" className="py-24 bg-[#FAF7F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[#C58940] font-semibold tracking-wider text-sm uppercase">Guest Reviews</span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#5C3D2E] mt-2 mb-4">
            Loved by Our Community
          </h2>
          <p className="text-[#2D2D2D]/70 font-light">
            Here's what our regular guests have to say about their Morning Brew experiences.
          </p>
        </div>

        {/* Testimonial Cards */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {testimonials.map((t, idx) => (
            <motion.div
              key={idx}
              variants={fadeUp}
              className="bg-[#FAF7F2] p-8 rounded-2xl border border-[#E8D9C4]/40 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between"
            >
              {/* Star Rating & Comment */}
              <div className="space-y-4">
                <div className="flex items-center gap-1 text-[#C58940]">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-current" />
                  ))}
                </div>
                <p className="text-[#2D2D2D]/85 font-light text-sm leading-relaxed italic">
                  "{t.comment}"
                </p>
              </div>

              {/* User Bio */}
              <div className="flex items-center gap-4 mt-8 pt-6 border-t border-[#E8D9C4]/35">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-12 h-12 rounded-full object-cover border border-[#E8D9C4]"
                />
                <div>
                  <h3 className="font-serif font-bold text-[#5C3D2E] text-base">
                    {t.name}
                  </h3>
                  <p className="text-xs text-[#2D2D2D]/60">
                    {t.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
