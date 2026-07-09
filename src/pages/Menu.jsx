import { motion } from 'framer-motion';
import MenuCard from '../components/MenuCard';

const Menu = () => {
  const menuCategories = [
    {
      category: "Starters",
      items: [
        {
          name: "Koonthal Pepper Fry",
          description: "Squid rings stir-fried with crushed black pepper, shallots, and curry leaves.",
          price: "₹450",
          image: "https://images.unsplash.com/photo-1599487405270-4591a5db99c8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
          tags: ["Spicy"]
        },
        {
          name: "Prawns Ghee Roast",
          description: "Fresh prawns roasted in pure ghee with a blend of ground spices.",
          price: "₹650",
          image: "https://images.unsplash.com/photo-1625937751876-45152bba5ea5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        }
      ]
    },
    {
      category: "Main Course",
      items: [
        {
          name: "Kerala Fish Curry",
          description: "Fresh seer fish simmered in a tangy, spicy coconut gravy with kokum.",
          price: "₹850",
          image: "https://images.unsplash.com/photo-1626776876729-abcb422960b7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
          tags: ["Signature"]
        },
        {
          name: "Malabar Mutton Stew",
          description: "Tender mutton cooked in a mild, aromatic coconut milk gravy with vegetables.",
          price: "₹750",
          image: "https://images.unsplash.com/photo-1548943487-a2e4e43b4859?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
          tags: ["Mild"]
        },
        {
          name: "Alleppey Chicken Curry",
          description: "Chicken cooked in a rich, roasted coconut paste with Kerala spices.",
          price: "₹600",
          image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        }
      ]
    },
    {
      category: "Breads & Rice",
      items: [
        {
          name: "Appam",
          description: "Soft, lacy fermented rice pancakes with a crisp edge.",
          price: "₹100",
          image: "https://images.unsplash.com/photo-1630445396366-8de20cc8b9a1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        },
        {
          name: "Malabar Parotta",
          description: "Flaky, layered flatbread cooked on a griddle.",
          price: "₹80",
          image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        }
      ]
    }
  ];

  return (
    <div className="pt-24 bg-deepBlack min-h-screen">
      {/* Header */}
      <section className="py-20 text-center relative overflow-hidden">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10"
        >
          <h1 className="text-5xl md:text-6xl font-playfair font-bold text-white mb-6">Culinary <span className="text-luxuryGold">Offerings</span></h1>
          <p className="text-gray-400 max-w-2xl mx-auto px-6 text-lg">
            Discover a curated menu featuring the finest dishes from across Kerala.
          </p>
        </motion.div>
      </section>

      {/* Menu Categories */}
      <section className="py-12">
        <div className="container mx-auto px-6 md:px-12">
          {menuCategories.map((category, catIndex) => (
            <div key={category.category} className="mb-20">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="flex items-center mb-10"
              >
                <h2 className="text-3xl font-playfair font-bold text-luxuryGold mr-6">{category.category}</h2>
                <div className="flex-1 h-px bg-white/10"></div>
              </motion.div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {category.items.map((item, index) => (
                  <MenuCard key={item.name} item={item} index={index} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Menu;
