import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import heroImg from '../assets/hero.png';

const Hero = () => {
  return (
    <div className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImg}
          alt="Cinematic Indian Food"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-deepBlack/80 via-deepBlack/50 to-deepBlack"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto mt-20">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-luxuryGold tracking-[0.3em] text-sm md:text-base uppercase mb-6"
        >
          A Taste of Kerala
        </motion.p>
        
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="text-5xl md:text-7xl lg:text-8xl font-playfair font-bold text-white mb-8 leading-tight drop-shadow-2xl"
        >
          Spice <span className="text-transparent bg-clip-text bg-gradient-to-r from-luxuryGold to-yellow-200">Haven</span>
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-gray-300 text-lg md:text-xl mb-12 max-w-2xl mx-auto font-light leading-relaxed"
        >
          Experience a cinematic culinary journey. We blend traditional authentic spices with modern luxury to create an unforgettable dining experience in the heart of Kochi.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6"
        >
          <Link
            to="/menu"
            className="px-8 py-4 bg-luxuryGold text-deepBlack font-semibold tracking-wider uppercase text-sm hover:bg-yellow-400 transition-colors shadow-[0_0_20px_rgba(212,175,55,0.3)]"
          >
            Explore Menu
          </Link>
          <Link
            to="/contact"
            className="px-8 py-4 border border-luxuryGold text-luxuryGold font-semibold tracking-wider uppercase text-sm hover:bg-luxuryGold/10 transition-colors"
          >
            Book a Table
          </Link>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center"
      >
        <span className="text-gray-400 text-xs tracking-[0.2em] mb-2 uppercase">Scroll</span>
        <div className="w-[1px] h-16 bg-white/20 relative overflow-hidden">
          <motion.div
            animate={{ y: [0, 64] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
            className="absolute top-0 left-0 w-full h-1/2 bg-luxuryGold"
          />
        </div>
      </motion.div>
    </div>
  );
};

export default Hero;
