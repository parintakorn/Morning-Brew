import { motion } from "framer-motion";
import { Phone, MessageCircle } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-[#FAF7F2] relative overflow-hidden">
      {/* Decorative Warm Shapes */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-64 h-64 bg-[#E8D9C4]/30 rounded-full blur-3xl -z-10" />
      <div className="absolute top-1/3 right-0 w-80 h-80 bg-[#C58940]/10 rounded-full blur-3xl -z-10" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Contact Container Box */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="bg-[#5C3D2E] text-[#FAF7F2] rounded-3xl p-8 sm:p-16 shadow-2xl relative overflow-hidden border border-[#E8D9C4]/20"
        >
          {/* Subtle patterned overlay */}
          <div className="absolute inset-0 bg-[radial-gradient(#C58940_1px,transparent_1px)] [background-size:24px_24px] opacity-10" />

          <div className="relative z-10 text-center max-w-2xl mx-auto space-y-6">
            <span className="text-[#C58940] font-semibold tracking-widest text-sm uppercase">Get In Touch</span>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold leading-tight">
              Let's Share a Fresh Cup of Coffee
            </h2>
            <p className="text-[#E8D9C4]/95 font-light text-base sm:text-lg leading-relaxed">
              Have questions, ordering a bulk pastry tray, or want to reserve a table? Reach out to us directly through LINE, Facebook, or phone call. We're happy to help!
            </p>
            
            {/* Contact Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8">
              {/* Call button */}
              <a
                href="tel:+6621234567"
                className="flex items-center justify-center gap-3 bg-[#FAF7F2] hover:bg-[#E8D9C4] text-[#5C3D2E] py-4 px-6 rounded-2xl font-bold shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <Phone className="w-5 h-5 text-[#C58940]" />
                <span>Call Us</span>
              </a>

              {/* LINE button */}
              <a
                href="https://line.me/ti/p/~@morningbrew"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 bg-[#06C755] hover:bg-[#05b04b] text-[#FAF7F2] py-4 px-6 rounded-2xl font-bold shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Add LINE</span>
              </a>

              {/* Facebook button */}
              <a
                href="https://facebook.com/morningbrewcafe"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 bg-[#1877F2] hover:bg-[#166fe5] text-[#FAF7F2] py-4 px-6 rounded-2xl font-bold shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
                <span>Facebook</span>
              </a>
            </div>

            {/* Micro-text */}
            <p className="text-xs text-[#E8D9C4]/60 pt-4 font-light">
              Response time on LINE & Facebook is typically under 10 minutes during business hours.
            </p>
          </div>

        </motion.div>

      </div>
    </section>
  );
}
