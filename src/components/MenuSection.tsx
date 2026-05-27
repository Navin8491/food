import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Filter } from 'lucide-react';

const menuCategories = ['All', 'Starters', 'Main Course', 'Desserts', 'Beverages'];

const menuItems = [
  { id: 1, name: 'Golden Scallop Carpaccio', category: 'Starters', price: '$45', description: 'Fresh scallops with citrus vinaigrette and microgreens', chef: 'Chef Marcus' },
  { id: 2, name: 'Wagyu Tartare', category: 'Starters', price: '$65', description: 'Premium wagyu beef with quail egg and truffle oil', chef: 'Chef Marcus' },
  { id: 3, name: 'Seared Foie Gras', category: 'Starters', price: '$55', description: 'Pan-seared foie gras with fig compote', chef: 'Chef Elena' },
  { id: 4, name: 'A5 Wagyu Ribeye', category: 'Main Course', price: '$185', description: '28-day aged A5 wagyu with seasonal vegetables', chef: 'Chef Marcus' },
  { id: 5, name: 'Lobster Thermidor', category: 'Main Course', price: '$145', description: 'Maine lobster in rich cognac cream sauce', chef: 'Chef Elena' },
  { id: 6, name: 'Duck Confit', category: 'Main Course', price: '$85', description: 'Slow-cooked duck leg with cherry reduction', chef: 'Chef Marcus' },
  { id: 7, name: 'Chocolate Sphere', category: 'Desserts', price: '$35', description: 'Dark chocolate sphere with gold leaf and raspberry coulis', chef: 'Pastry Chef Sofia' },
  { id: 8, name: 'Vanilla Bean Panna Cotta', category: 'Desserts', price: '$28', description: 'Silky panna cotta with passion fruit and mint', chef: 'Pastry Chef Sofia' },
  { id: 9, name: 'Vintage Champagne', category: 'Beverages', price: '$95', description: 'Dom Pérignon 2012 Vintage', chef: 'Sommelier James' },
  { id: 10, name: 'Signature Martini', category: 'Beverages', price: '$32', description: 'Grey Goose with elderflower and cucumber', chef: 'Sommelier James' },
];

const MenuSection = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredItems = activeCategory === 'All'
    ? menuItems
    : menuItems.filter(item => item.category === activeCategory);

  return (
    <section className="relative py-32 px-4 overflow-hidden bg-gradient-to-b from-charcoal via-[#0a0d0f] to-charcoal">
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-center mb-16"
        >
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="inline-block px-4 py-2 text-sm tracking-widest text-emerald/80 uppercase mb-4"
          >
            Our Menu
          </motion.span>
          <h2 className="text-5xl md:text-7xl font-display font-bold mb-6">
            Culinary <span className="gradient-text">Journey</span>
          </h2>
          <p className="text-lg text-cream/60 max-w-2xl mx-auto">
            Discover our carefully curated menu featuring the finest ingredients and innovative techniques.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-wrap justify-center gap-4 mb-16"
        >
          {menuCategories.map((category) => (
            <motion.button
              key={category}
              onClick={() => setActiveCategory(category)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`relative px-6 py-3 rounded-full transition-all duration-300 ${
                activeCategory === category
                  ? 'bg-emerald text-charcoal font-semibold'
                  : 'glass text-cream/70 hover:bg-emerald/10 hover:text-emerald'
              }`}
            >
              {activeCategory === category && (
                <motion.div
                  layoutId="activeCategory"
                  className="absolute inset-0 bg-emerald rounded-full"
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              )}
              <span className="relative z-10 flex items-center gap-2">
                {category === 'All' && <Filter className="w-4 h-4" />}
                {category}
              </span>
            </motion.button>
          ))}
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                whileHover={{ y: -5 }}
                className="group relative glass rounded-2xl p-6 overflow-hidden"
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-emerald/0 via-emerald/5 to-emerald/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                />
                <div className="relative">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <span className="text-xs text-emerald/60 uppercase tracking-wider">
                        {item.category}
                      </span>
                      <h3 className="text-xl font-semibold mt-1 group-hover:text-emerald transition-colors">
                        {item.name}
                      </h3>
                    </div>
                    <span className="text-2xl font-bold gradient-text">{item.price}</span>
                  </div>
                  <p className="text-cream/60 text-sm mb-4">{item.description}</p>
                  <div className="flex items-center gap-2 text-xs text-cream/40">
                    <span className="w-2 h-2 rounded-full bg-emerald" />
                    <span>By {item.chef}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default MenuSection;
