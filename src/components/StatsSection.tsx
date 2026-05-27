import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Award, Clock, Users, Star } from 'lucide-react';

const stats = [
  { icon: <Award className="w-8 h-8" />, value: 15, label: 'Michelin Stars', suffix: '' },
  { icon: <Clock className="w-8 h-8" />, value: 25, label: 'Years of Excellence', suffix: '+' },
  { icon: <Users className="w-8 h-8" />, value: 500, label: 'Satisfied Guests Daily', suffix: '+' },
  { icon: <Star className="w-8 h-8" />, value: 4.9, label: 'Average Rating', suffix: '/5' },
];

const StatCard = ({ stat, index }: { stat: typeof stats[0]; index: number }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      whileHover={{ y: -10 }}
      className="relative group"
    >
      <motion.div
        className="glass-dark rounded-3xl p-8 h-full relative overflow-hidden"
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.5 }}
      >
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-emerald/0 via-emerald/10 to-emerald/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        />
        <div className="absolute -inset-1 bg-gradient-to-r from-emerald/20 to-teal/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="relative z-10">
          <motion.div
            animate={{ rotate: [0, 10, 0] }}
            transition={{ duration: 4, repeat: Infinity, delay: index * 0.5 }}
            className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald/20 to-teal/20 flex items-center justify-center text-emerald mb-6"
          >
            {stat.icon}
          </motion.div>
          <motion.div className="mb-2">
            <motion.span
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 1, delay: index * 0.1 + 0.5 }}
              className="text-5xl md:text-6xl font-display font-bold gradient-text"
            >
              {stat.value}
            </motion.span>
            <span className="text-2xl text-cream/60 ml-1">{stat.suffix}</span>
          </motion.div>
          <p className="text-cream/60 text-sm uppercase tracking-wider">{stat.label}</p>
        </div>
      </motion.div>
    </motion.div>
  );
};

const StatsSection = () => {
  return (
    <section className="relative py-32 px-4 overflow-hidden bg-gradient-to-b from-charcoal to-[#0c0f10]">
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
            Our Achievements
          </motion.span>
          <h2 className="text-5xl md:text-7xl font-display font-bold mb-6">
            Numbers That <span className="gradient-text">Speak</span>
          </h2>
          <p className="text-lg text-cream/60 max-w-2xl mx-auto">
            Our commitment to excellence is reflected in every number, every review, and every satisfied guest.
          </p>
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <StatCard key={index} stat={stat} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
