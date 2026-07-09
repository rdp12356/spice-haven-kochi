import { motion } from 'framer-motion';

const About = () => {
  return (
    <div className="pt-24 bg-deepBlack min-h-screen">
      {/* Header */}
      <section className="py-20 text-center relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-3xl bg-luxuryGold/5 blur-[100px] rounded-full pointer-events-none"></div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10"
        >
          <h1 className="text-5xl md:text-6xl font-playfair font-bold text-white mb-6">Our <span className="text-luxuryGold">Story</span></h1>
          <p className="text-gray-400 max-w-2xl mx-auto px-6 text-lg">
            A journey of passion, spices, and the relentless pursuit of culinary perfection in Kochi.
          </p>
        </motion.div>
      </section>

      {/* Content */}
      <section className="py-16 bg-darkGray">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:w-1/2"
            >
              <h2 className="text-3xl font-playfair text-white mb-6">The Essence of Kerala</h2>
              <p className="text-gray-400 mb-4 leading-relaxed">
                Spice Haven was born from a desire to showcase the authentic flavors of Kerala to the world. Our founders, rooted in the rich traditions of the Malabar coast, set out to create a dining experience that is both deeply traditional and refreshingly modern.
              </p>
              <p className="text-gray-400 leading-relaxed">
                Every dish is a testament to the diverse cultural influences that have shaped Kerala's cuisine—from the Syrian Christian meat delicacies to the Mappila biryanis and the sadhya feasts. We source our spices directly from local farmers in Wayanad and Idukki to ensure unparalleled freshness and quality.
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:w-1/2"
            >
              <img 
                src="https://images.unsplash.com/photo-1596450514735-111a2fe02935?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                alt="Spices" 
                className="w-full rounded-2xl shadow-2xl"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Chef Intro */}
      <section className="py-24 bg-deepBlack">
        <div className="container mx-auto px-6 md:px-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="w-48 h-48 mx-auto mb-8 rounded-full overflow-hidden border-4 border-luxuryGold">
              <img 
                src="https://images.unsplash.com/photo-1583394838336-acd977736f90?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" 
                alt="Head Chef" 
                className="w-full h-full object-cover"
              />
            </div>
            <h2 className="text-4xl font-playfair font-bold text-white mb-2">Chef Rajesh <span className="text-luxuryGold">Menon</span></h2>
            <p className="text-luxuryGold tracking-widest uppercase text-sm mb-8">Executive Head Chef</p>
            <p className="text-gray-400 max-w-3xl mx-auto leading-relaxed italic">
              "Cooking is not just about combining ingredients; it's about telling a story. With Spice Haven, I want to take our guests on a journey through the backwaters, spice plantations, and historic trading ports of Kerala."
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;
