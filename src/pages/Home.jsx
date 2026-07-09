import { motion } from 'framer-motion';
import Hero from '../components/Hero';
import MenuCard from '../components/MenuCard';

const Home = () => {
  const featuredMenu = [
    {
      name: "Kerala Fish Curry",
      description: "Fresh seer fish simmered in a tangy, spicy coconut gravy with kokum and curry leaves.",
      price: "₹850",
      image: "https://images.unsplash.com/photo-1626776876729-abcb422960b7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      tags: ["Signature", "Spicy"]
    },
    {
      name: "Thalassery Chicken Biryani",
      description: "Fragrant kaima rice cooked with tender chicken pieces, caramelized onions, and aromatic spices.",
      price: "₹650",
      image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      tags: ["Must Try"]
    },
    {
      name: "Beef Fry (Ularthiyathu)",
      description: "Slow-roasted beef tossed with coconut slices, black pepper, and traditional Kerala spices.",
      price: "₹550",
      image: "https://images.unsplash.com/photo-1606471191009-63994c53433b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      tags: ["Spicy", "Chef's Special"]
    }
  ];

  const testimonials = [
    {
      name: "Arjun M.",
      text: "The best authentic Kerala cuisine I've had in a fine dining setting. The ambiance is breathtaking.",
      rating: 5
    },
    {
      name: "Sarah K.",
      text: "Every dish is a work of art. The attention to detail and flavors are simply unmatched.",
      rating: 5
    }
  ];

  return (
    <div>
      <Hero />

      {/* About Snippet */}
      <section className="py-24 bg-darkGray relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-luxuryGold/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="md:w-1/2"
            >
              <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-6 text-white">
                A Symphony of <span className="text-luxuryGold">Flavors</span>
              </h2>
              <p className="text-gray-400 text-lg leading-relaxed mb-8">
                At Spice Haven, we redefine Kerala cuisine by blending centuries-old traditional recipes with contemporary culinary techniques. Set in a luxurious ambiance, every meal is designed to be an unforgettable cinematic experience.
              </p>
              <motion.a 
                href="/about"
                className="inline-block border-b-2 border-luxuryGold text-luxuryGold pb-1 font-semibold tracking-wider hover:text-white hover:border-white transition-colors"
              >
                Discover Our Story
              </motion.a>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="md:w-1/2 relative"
            >
              <div className="aspect-[4/5] overflow-hidden rounded-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                  alt="Restaurant Ambiance" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -left-8 w-48 h-48 bg-deepBlack border-4 border-darkGray p-4 rounded-xl hidden md:block">
                <img 
                  src="https://images.unsplash.com/photo-1596797038530-2c107229654b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" 
                  alt="Spices" 
                  className="w-full h-full object-cover rounded-lg"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Menu */}
      <section className="py-24 bg-deepBlack">
        <div className="container mx-auto px-6 md:px-12">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-playfair font-bold text-white mb-4">Featured <span className="text-luxuryGold">Delicacies</span></h2>
            <p className="text-gray-400 max-w-2xl mx-auto">Curated selections from our master chefs, showcasing the rich heritage of God's Own Country.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredMenu.map((item, index) => (
              <MenuCard key={item.name} item={item} index={index} />
            ))}
          </div>

          <div className="mt-16 text-center">
            <motion.a 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="/menu"
              className="inline-block px-10 py-4 border-2 border-luxuryGold text-luxuryGold font-bold tracking-widest uppercase hover:bg-luxuryGold hover:text-deepBlack transition-all"
            >
              View Full Menu
            </motion.a>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-darkGray relative">
        <div className="container mx-auto px-6 md:px-12 text-center">
          <h2 className="text-4xl font-playfair font-bold text-white mb-16">Guest <span className="text-luxuryGold">Experiences</span></h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {testimonials.map((t, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="bg-deepBlack/50 p-8 rounded-2xl border border-white/5"
              >
                <div className="flex justify-center text-luxuryGold mb-6">
                  {[...Array(t.rating)].map((_, i) => (
                    <span key={i}>★</span>
                  ))}
                </div>
                <p className="text-gray-300 italic mb-6 text-lg">"{t.text}"</p>
                <h4 className="text-white font-playfair font-bold text-xl">- {t.name}</h4>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
