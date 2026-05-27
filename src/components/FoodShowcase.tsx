import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChefHat, Leaf, Star, Award } from 'lucide-react';

const foodItems = [
  {
    title: 'Truffle Wagyu',
    description: 'Premium A5 wagyu with black truffle shavings',
    price: '$185',
    icon: <Award className="w-8 h-8" />,
    gradient: 'from-emerald to-teal',
  },
  {
    title: 'Ocean Symphony',
    description: 'Fresh seafood medley with saffron foam',
    price: '$145',
    icon: <Star className="w-8 h-8" />,
    gradient: 'from-teal to-cyan',
  },
  {
    title: 'Garden Essence',
    description: 'Organic vegetables with herb-infused oil',
    price: '$95',
    icon: <Leaf className="w-8 h-8" />,
    gradient: 'from-emerald to-green',
  },
  {
    title: 'Chef\'s Creation',
    description: 'Daily special with seasonal ingredients',
    price: '$165',
    icon: <ChefHat className="w-8 h-8" />,
    gradient: 'from-teal to-emerald',
  },
];

const FoodShowcase = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  return (
    <motion.section
      ref={sectionRef}
      style={{ opacity }}
      className="relative py-32 px-4 overflow-hidden"
    >
      {/* Kinetic Typography */}
      <div className="absolute inset-0 flex items-center justify-center overflow-hidden opacity-5">
        <motion.div
          animate={{ x: ['0%', '-50%', '0%'] }}
          transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
          className="whitespace-nowrap"
        >
          <span className="text-[10vw] font-bold font-display text-cream/20">
            MODERN TASTE • ELEGANT FLAVORS • LUXURY CUISINE • FRESH EXPERIENCE •
          </span>
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-center mb-20"
        >
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="inline-block px-4 py-2 text-sm tracking-widest text-emerald/80 uppercase mb-4"
          >
            Signature Dishes
          </motion.span>
          <h2 className="text-5xl md:text-7xl font-display font-bold mb-6">
            Culinary <span className="gradient-text">Excellence</span>
          </h2>
          <p className="text-lg text-cream/60 max-w-2xl mx-auto">
            Each dish is a masterpiece crafted with passion, precision, and the finest ingredients from around the world.
          </p>
        </motion.div>

        {/* Food Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {foodItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group relative"
            >
              <motion.div
                className="relative h-96 rounded-3xl overflow-hidden glass-dark"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.5 }}
              >
                {/* Glow Effect on Hover */}
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-0 group-hover:opacity-20 transition-opacity duration-500`}
                />

                {/* Animated Border */}
                <div className="absolute inset-0 rounded-3xl">
                  <motion.div
                    className={`absolute inset-0 rounded-3xl border-2 border-transparent group-hover:border-emerald/30 transition-colors duration-500`}
                  />
                </div>

                {/* Content */}
                <div className="relative h-full p-8 flex flex-col justify-between">
                  <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 4, repeat: Infinity, delay: index * 0.5 }}
                    className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald/20 to-teal/20 flex items-center justify-center text-emerald"
                  >
                    {item.icon}
                  </motion.div>

                  <div>
                    <motion.h3
                      className="text-2xl font-display font-semibold mb-2 group-hover:text-emerald transition-colors"
                    >
                      {item.title}
                    </motion.h3>
                    <p className="text-cream/60 text-sm mb-4">{item.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold gradient-text">{item.price}</span>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="w-10 h-10 rounded-full bg-emerald/10 flex items-center justify-center text-emerald hover:bg-emerald hover:text-charcoal transition-all"
                      >
                        +
                      </motion.button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default FoodShowcase;
