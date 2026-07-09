import { motion } from 'framer-motion';

const Gallery = () => {
  const images = [
    { src: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80", alt: "Restaurant Interior", span: "col-span-2 row-span-2" },
    { src: "https://images.unsplash.com/photo-1589302168068-964664d93cb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", alt: "Biryani" },
    { src: "https://images.unsplash.com/photo-1626776876729-abcb422960b7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", alt: "Fish Curry" },
    { src: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", alt: "Dining Setup" },
    { src: "https://images.unsplash.com/photo-1596450514735-111a2fe02935?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", alt: "Spices", span: "col-span-2" },
    { src: "https://images.unsplash.com/photo-1606471191009-63994c53433b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", alt: "Beef Fry" }
  ];

  return (
    <div className="pt-24 bg-deepBlack min-h-screen">
      <section className="py-20 text-center relative overflow-hidden">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10"
        >
          <h1 className="text-5xl md:text-6xl font-playfair font-bold text-white mb-6">Visual <span className="text-luxuryGold">Journey</span></h1>
          <p className="text-gray-400 max-w-2xl mx-auto px-6 text-lg">
            A glimpse into the luxurious ambiance and exquisite culinary creations at Spice Haven.
          </p>
        </motion.div>
      </section>

      <section className="py-12 pb-24">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[250px]">
            {images.map((img, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative overflow-hidden group rounded-xl ${img.span || ''}`}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-in-out"
                />
                <div className="absolute inset-0 bg-deepBlack/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="text-white font-playfair text-xl tracking-wider">{img.alt}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Gallery;
