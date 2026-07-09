import { motion } from 'framer-motion';
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from 'react-icons/fa';

const Contact = () => {
  return (
    <div className="pt-24 bg-deepBlack min-h-screen">
      <section className="py-20 text-center relative overflow-hidden">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-luxuryGold/5 blur-[100px] rounded-full pointer-events-none"></div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10"
        >
          <h1 className="text-5xl md:text-6xl font-playfair font-bold text-white mb-6">Reserve Your <span className="text-luxuryGold">Table</span></h1>
          <p className="text-gray-400 max-w-2xl mx-auto px-6 text-lg">
            Join us for an unforgettable dining experience. Book a table online or contact us directly.
          </p>
        </motion.div>
      </section>

      <section className="py-12 pb-24">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex flex-col lg:flex-row gap-16">
            
            {/* Contact Info & Map */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:w-1/2 space-y-12"
            >
              <div>
                <h2 className="text-3xl font-playfair text-white mb-8">Get In Touch</h2>
                <div className="space-y-6 text-gray-400">
                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-darkGray rounded-full flex items-center justify-center mr-4 border border-white/5 shrink-0 text-luxuryGold">
                      <FaMapMarkerAlt size={20} />
                    </div>
                    <div>
                      <h4 className="text-white font-semibold mb-1">Location</h4>
                      <p>123 Marine Drive, Fort Kochi<br/>Kerala 682001, India</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-darkGray rounded-full flex items-center justify-center mr-4 border border-white/5 shrink-0 text-luxuryGold">
                      <FaPhoneAlt size={18} />
                    </div>
                    <div>
                      <h4 className="text-white font-semibold mb-1">Phone</h4>
                      <p>+91 98765 43210</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-darkGray rounded-full flex items-center justify-center mr-4 border border-white/5 shrink-0 text-luxuryGold">
                      <FaEnvelope size={18} />
                    </div>
                    <div>
                      <h4 className="text-white font-semibold mb-1">Email</h4>
                      <p>reservations@spicehaven.com</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map Embed Placeholder (using an iframe) */}
              <div className="h-64 w-full rounded-2xl overflow-hidden border border-white/10">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3929.588636183661!2d76.24151741530962!3d9.96814989287311!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b086d06d44d4cd3%3A0xc3f8e6eec28d447a!2sFort%20Kochi%2C%20Kochi%2C%20Kerala!5e0!3m2!1sen!2sin!4v1684567890123!5m2!1sen!2sin" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0, filter: 'grayscale(1) invert(0.9) hue-rotate(180deg)' }} 
                  allowFullScreen="" 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Google Maps"
                ></iframe>
              </div>
            </motion.div>

            {/* Reservation Form */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:w-1/2"
            >
              <div className="glass-card p-8 md:p-10">
                <h3 className="text-2xl font-playfair font-bold text-white mb-6">Book a Table</h3>
                <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm text-gray-400 mb-2">Name</label>
                      <input 
                        type="text" 
                        className="w-full bg-deepBlack/50 border border-white/10 rounded-md px-4 py-3 text-white focus:outline-none focus:border-luxuryGold transition-colors"
                        placeholder="Your full name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-400 mb-2">Phone</label>
                      <input 
                        type="tel" 
                        className="w-full bg-deepBlack/50 border border-white/10 rounded-md px-4 py-3 text-white focus:outline-none focus:border-luxuryGold transition-colors"
                        placeholder="Your phone number"
                      />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm text-gray-400 mb-2">Date</label>
                      <input 
                        type="date" 
                        className="w-full bg-deepBlack/50 border border-white/10 rounded-md px-4 py-3 text-white focus:outline-none focus:border-luxuryGold transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-400 mb-2">Time</label>
                      <input 
                        type="time" 
                        className="w-full bg-deepBlack/50 border border-white/10 rounded-md px-4 py-3 text-white focus:outline-none focus:border-luxuryGold transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm text-gray-400 mb-2">Guests</label>
                    <select className="w-full bg-deepBlack/50 border border-white/10 rounded-md px-4 py-3 text-white focus:outline-none focus:border-luxuryGold transition-colors appearance-none">
                      <option value="2">2 People</option>
                      <option value="3">3 People</option>
                      <option value="4">4 People</option>
                      <option value="5">5 People</option>
                      <option value="6+">6+ People (Contact us)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm text-gray-400 mb-2">Special Requests</label>
                    <textarea 
                      rows="4" 
                      className="w-full bg-deepBlack/50 border border-white/10 rounded-md px-4 py-3 text-white focus:outline-none focus:border-luxuryGold transition-colors"
                      placeholder="Any dietary requirements or special occasions?"
                    ></textarea>
                  </div>

                  <button 
                    type="submit"
                    className="w-full bg-luxuryGold text-deepBlack font-bold py-4 rounded-md tracking-wider uppercase hover:bg-yellow-400 transition-colors shadow-lg"
                  >
                    Confirm Reservation
                  </button>
                </form>
              </div>
            </motion.div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
