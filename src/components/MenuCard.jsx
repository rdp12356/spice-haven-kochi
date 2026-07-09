import { motion } from 'framer-motion';

const MenuCard = ({ item, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="glass-card overflow-hidden group cursor-pointer"
    >
      <div className="relative h-48 sm:h-64 overflow-hidden">
        <img
          src={item.image || "https://images.unsplash.com/photo-1589302168068-964664d93cb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"}
          alt={item.name}
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-in-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-deepBlack to-transparent opacity-80"></div>
        <div className="absolute bottom-4 right-4 bg-luxuryGold text-deepBlack font-bold px-3 py-1 rounded-sm shadow-lg">
          {item.price}
        </div>
      </div>
      
      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-playfair font-bold text-white group-hover:text-luxuryGold transition-colors">
            {item.name}
          </h3>
        </div>
        <p className="text-gray-400 text-sm leading-relaxed mb-4">
          {item.description}
        </p>
        
        {item.tags && (
          <div className="flex flex-wrap gap-2">
            {item.tags.map(tag => (
              <span key={tag} className="text-xs text-luxuryGold border border-luxuryGold/30 px-2 py-1 rounded-sm bg-luxuryGold/5">
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default MenuCard;
