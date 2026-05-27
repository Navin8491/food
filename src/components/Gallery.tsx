import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Camera, Maximize2 } from 'lucide-react';

const galleryItems = [
  { id: 1, title: 'Plating Perfection', category: 'Dishes', gradient: 'from-emerald/40 to-teal/40' },
  { id: 2, title: 'Ambient Lighting', category: 'Interior', gradient: 'from-teal/40 to-cyan/40' },
  { id: 3, title: 'Fresh Ingredients', category: 'Kitchen', gradient: 'from-emerald/40 to-green/40' },
  { id: 4, title: 'Elegant Setting', category: 'Interior', gradient: 'from-teal/40 to-silver/40' },
  { id: 5, title: 'Chef at Work', category: 'Kitchen', gradient: 'from-emerald/40 to-teal/40' },
  { id: 6, title: 'Signature Cocktail', category: 'Beverages', gradient: 'from-teal/40 to-emerald/40' },
  { id: 7, title: 'Private Dining', category: 'Interior', gradient: 'from-emerald/40 to-cyan/40' },
  { id: 8, title: 'Dessert Art', category: 'Dishes', gradient: 'from-teal/40 to-green/40' },
];

const Gallery = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <motion.section
      ref={sectionRef}
      style={{ opacity }}
      className="relative py-32 px-4 overflow-hidden bg-gradient-to-b from-charcoal via-[#0a0c0e] to-charcoal"
    >
      <div className="max-w-7xl mx-auto relative z-10">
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
            Visual Journey
          </motion.span>
          <h2 className="text-5xl md:text-7xl font-display font-bold mb-6">
            Culinary <span className="gradient-text">Gallery</span>
          </h2>
          <p className="text-lg text-cream/60 max-w-2xl mx-auto">
            Experience the artistry and passion behind every dish through our visual collection.
          </p>
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {galleryItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, delay: index * 0.05 }}
              className="group relative"
            >
              <motion.div
                className="relative aspect-[4/5] rounded-2xl overflow-hidden glass-dark"
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.5 }}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient}`} />
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute inset-0" style={{
                    backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.3) 1px, transparent 0)',
                    backgroundSize: '20px 20px'
                  }} />
                </div>
                <motion.div
                  className="absolute inset-0 bg-charcoal/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    whileHover={{ scale: 1.1 }}
                    className="w-14 h-14 rounded-full bg-emerald flex items-center justify-center text-charcoal"
                  >
                    <Maximize2 className="w-6 h-6" />
                  </motion.div>
                </motion.div>
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-charcoal to-transparent">
                  <motion.span
                    className="text-xs text-emerald/80 uppercase tracking-wider mb-2 block"
                  >
                    {item.category}
                  </motion.span>
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group px-8 py-4 glass rounded-full flex items-center gap-3 mx-auto hover:bg-emerald hover:text-charcoal transition-all duration-300"
          >
            <Camera className="w-5 h-5" />
            View Full Gallery
            <motion.span
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              →
            </motion.span>
          </motion.button>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Gallery;
