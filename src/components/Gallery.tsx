import { motion } from "framer-motion";
import { hoverScaleZoom, staggerContainer, fadeUp } from "../lib/animations";

export default function Gallery() {
  const photos = [
    {
      src: "/images/gallery_1.png",
      alt: "Roasted coffee beans in wooden bowl",
      title: "Artisanal Roasting",
      span: "md:col-span-2 md:row-span-1"
    },
    {
      src: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=600&auto=format&fit=crop",
      alt: "Warm steam coffee mug",
      title: "Morning Light",
      span: "md:col-span-1 md:row-span-1"
    },
    {
      src: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=600&auto=format&fit=crop",
      alt: "Pouring milk art",
      title: "Precision Brewing",
      span: "md:col-span-1 md:row-span-2"
    },
    {
      src: "/images/gallery_2.png",
      alt: "Cozy interior of Morning Brew shop",
      title: "Cozy Corners",
      span: "md:col-span-2 md:row-span-2"
    },
    {
      src: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?q=80&w=600&auto=format&fit=crop",
      alt: "Barista preparing drink",
      title: "Craft & Care",
      span: "md:col-span-1 md:row-span-1"
    }
  ];

  return (
    <section className="py-24 bg-[#E8D9C4]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[#C58940] font-semibold tracking-wider text-sm uppercase">Moments Captured</span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#5C3D2E] mt-2 mb-4">
            Inside Morning Brew
          </h2>
          <p className="text-[#2D2D2D]/70 font-light">
            A sneak peek into our rustic space, detailing the visual texture and warmth of our daily craft.
          </p>
        </div>

        {/* Gallery Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[250px]"
        >
          {photos.map((photo, index) => (
            <motion.div
              key={index}
              variants={fadeUp}
              className={`relative overflow-hidden rounded-2xl group shadow-sm hover:shadow-md cursor-pointer ${photo.span}`}
            >
              {/* Image */}
              <motion.img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                whileHover={hoverScaleZoom.whileHover}
                className="w-full h-full object-cover transition-transform duration-500"
              />

              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#5C3D2E]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <div className="text-[#FAF7F2]">
                  <p className="text-xs text-[#E8D9C4] uppercase tracking-wider font-semibold mb-1">
                    Morning Brew
                  </p>
                  <h3 className="font-serif text-lg font-bold">
                    {photo.title}
                  </h3>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
