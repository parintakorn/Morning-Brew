import { MapPin, Clock, Phone, Navigation } from "lucide-react";

export default function Location() {
  return (
    <section id="location" className="py-24 bg-[#E8D9C4]/20 border-t border-[#E8D9C4]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Details Column */}
          <div className="lg:col-span-5 flex flex-col justify-center space-y-8">
            <div>
              <span className="text-[#C58940] font-semibold tracking-wider text-sm uppercase">Find Us</span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#5C3D2E] mt-2 mb-4">
                Visit Our Shop
              </h2>
              <p className="text-[#2D2D2D]/70 font-light leading-relaxed">
                Step inside and breathe in the aroma of freshly ground coffee. Find us at the heart of Siam, Bangkok.
              </p>
            </div>

            <div className="space-y-6">
              {/* Address */}
              <div className="flex gap-4 items-start">
                <div className="p-3 bg-[#5C3D2E] text-[#FAF7F2] rounded-xl shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-[#5C3D2E] text-base mb-1">Our Location</h3>
                  <p className="text-sm text-[#2D2D2D]/80 font-light leading-relaxed">
                    991 Rama I Rd, Pathum Wan District, Bangkok 10330 (Siam Paragon G-Floor)
                  </p>
                </div>
              </div>

              {/* Hours */}
              <div className="flex gap-4 items-start">
                <div className="p-3 bg-[#5C3D2E] text-[#FAF7F2] rounded-xl shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-[#5C3D2E] text-base mb-1">Business Hours</h3>
                  <p className="text-sm text-[#2D2D2D]/80 font-light">
                    Monday - Friday: 07:00 AM - 08:00 PM
                  </p>
                  <p className="text-sm text-[#2D2D2D]/80 font-light">
                    Saturday - Sunday: 08:00 AM - 09:00 PM
                  </p>
                </div>
              </div>

              {/* Contact Phone */}
              <div className="flex gap-4 items-start">
                <div className="p-3 bg-[#5C3D2E] text-[#FAF7F2] rounded-xl shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-[#5C3D2E] text-base mb-1">Phone Number</h3>
                  <p className="text-sm text-[#2D2D2D]/80 font-light">
                    +66 2 123 4567
                  </p>
                </div>
              </div>
            </div>

            {/* Directions Button */}
            <a
              href="https://maps.app.goo.gl/uX7Mv5JgZJbL6V2u5"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#5C3D2E] hover:bg-[#C58940] text-[#FAF7F2] px-6 py-3.5 rounded-xl font-semibold shadow-md transition-all duration-300 self-start group"
            >
              <Navigation className="w-4 h-4" />
              <span>Get Directions</span>
            </a>
          </div>

          {/* Map Column */}
          <div className="lg:col-span-7 relative min-h-[350px] lg:min-h-full rounded-2xl overflow-hidden shadow-md border border-[#E8D9C4]/50">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3875.568326966144!2d100.5283478!3d13.7468175!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30e299292a17336f%3A0xf675dfb3bb060195!2sSiam%20Paragon!5e0!3m2!1sen!2sth!4v1700000000000!5m2!1sen!2sth"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "350px" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Morning Brew Location Map"
              className="absolute inset-0 w-full h-full"
            />
          </div>

        </div>
        
      </div>
    </section>
  );
}
