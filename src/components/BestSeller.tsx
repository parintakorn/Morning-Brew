import { motion } from "framer-motion";
import { hoverLift, staggerContainer, fadeUp } from "../lib/animations";
import { ArrowRight, ShoppingCart } from "lucide-react";

export default function BestSeller() {
  const menuItems = [
    {
      name: "Artisan Latte",
      description: "Creamy double espresso poured over velvety steamed milk, topped with exquisite custom leaf art.",
      price: "120 THB",
      image: "/images/coffee_latte.png",
      tag: "Best Seller"
    },
    {
      name: "Rich Espresso",
      description: "Intense, robust double shot extracted to absolute precision, displaying a golden hazelnut crema.",
      price: "90 THB",
      image: "/images/coffee_espresso.png",
      tag: "Signature"
    },
    {
      name: "Classic Cappuccino",
      description: "Perfect balance of espresso, warm milk, and a thick, luxurious layer of aerated milk foam.",
      price: "110 THB",
      image: "/images/coffee_cappuccino.png",
      tag: "Popular"
    }
  ];

  return (
    <section id="menu" className="py-24 bg-[#E8D9C4]/20 border-y border-[#E8D9C4]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[#C58940] font-semibold tracking-wider text-sm uppercase">Curated Selection</span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#5C3D2E] mt-2 mb-4">
            Our Best Sellers
          </h2>
          <p className="text-[#2D2D2D]/70 font-light leading-relaxed">
            Indulge in our masterfully crafted drinks, loved by our community. Hand-roasted and brewed fresh to elevate your coffee standards.
          </p>
        </div>

        {/* Grid of 3 Menu Cards */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {menuItems.map((item, index) => (
            <motion.div
              key={index}
              variants={fadeUp}
              whileHover={hoverLift.whileHover}
              className="bg-[#FAF7F2] rounded-2xl overflow-hidden shadow-md hover:shadow-xl border border-[#E8D9C4]/30 transition-all duration-300 flex flex-col h-full"
            >
              {/* Product Image */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#5C3D2E]/10">
                <span className="absolute top-4 left-4 z-10 bg-[#5C3D2E] text-[#FAF7F2] text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider">
                  {item.tag}
                </span>
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />
              </div>

              {/* Product Content */}
              <div className="p-6 flex flex-col flex-grow justify-between">
                <div className="space-y-3">
                  <div className="flex justify-between items-start gap-2">
                    <h3 className="font-serif text-xl font-bold text-[#5C3D2E] hover:text-[#C58940] transition-colors cursor-pointer">
                      {item.name}
                    </h3>
                    <span className="text-[#C58940] font-bold text-lg whitespace-nowrap">
                      {item.price}
                    </span>
                  </div>
                  <p className="text-[#2D2D2D]/75 text-sm font-light leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Card CTA */}
                <div className="pt-6 mt-6 border-t border-[#E8D9C4]/40 flex items-center justify-between">
                  <a
                    href="#contact"
                    className="flex items-center gap-2 text-xs font-semibold text-[#5C3D2E] hover:text-[#C58940] transition-colors group"
                  >
                    <span>Order Now</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </a>
                  <button
                    aria-label={`Add ${item.name} to order`}
                    className="p-2 rounded-xl bg-[#5C3D2E]/5 hover:bg-[#5C3D2E] hover:text-[#FAF7F2] text-[#5C3D2E] transition-all duration-300"
                  >
                    <ShoppingCart className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
