import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Clock, MapPin, Users, Sparkles } from 'lucide-react';

const experiences = [
  {
    icon: <Clock className="w-8 h-8" />,
    title: 'Timeless Ambiance',
    description: 'Immerse yourself in an atmosphere where every moment feels extraordinary.',
  },
  {
    icon: <MapPin className="w-8 h-8" />,
    title: 'Prime Location',
    description: 'Nestled in the heart of the city with breathtaking panoramic views.',
  },
  {
    icon: <Users className="w-8 h-8" />,
    title: 'Expert Team',
    description: 'Our award-winning chefs bring decades of culinary mastery.',
  },
  {
    icon: <Sparkles className="w-8 h-8" />,
    title: 'Unforgettable Moments',
    description: 'Create memories that last a lifetime with our impeccable service.',
  },
];

const RestaurantExperience = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.8]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <motion.section
      ref={sectionRef}
      style={{ scale, opacity }}
      className="relative py-32 overflow-hidden"
    >
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal via-[#0f1215] to-charcoal" />

      {/* Kinetic Typography */}
      <div className="absolute inset-0 flex items-center justify-center overflow-hidden opacity-5">
        <motion.div
          animate={{ x: ['-50%', '0%', '-50%'] }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
          className="whitespace-nowrap"
        >
          <span className="text-[12vw] font-bold font-display text-cream/20">
            ELEGANT FLAVORS • MODERN TASTE • LUXURY CUISINE • PREMIUM DINING •
          </span>
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="inline-block px-4 py-2 text-sm tracking-widest text-emerald/80 uppercase mb-4"
            >
              The Experience
            </motion.span>
            <h2 className="text-5xl md:text-7xl font-display font-bold mb-6">
              Where Every{' '}
              <span className="gradient-text">Detail</span>{' '}
              Matters
            </h2>
            <p className="text-lg text-cream/60 mb-8 leading-relaxed">
              At NOVA, we believe dining is not just about food—it's about creating an immersive experience that engages all your senses. From the moment you step through our doors, you'll be transported to a world of elegance and sophistication.
            </p>

            <div className="grid grid-cols-2 gap-6">
              {experiences.slice(0, 2).map((exp, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.4 + index * 0.1 }}
                  className="glass rounded-2xl p-6 hover:bg-emerald/5 transition-colors"
                >
                  <div className="text-emerald mb-4">{exp.icon}</div>
                  <h3 className="text-xl font-semibold mb-2">{exp.title}</h3>
                  <p className="text-sm text-cream/60">{exp.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Visual */}
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 6, repeat: Infinity }}
              className="relative aspect-square rounded-3xl overflow-hidden glass-dark"
            >
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-emerald/30 via-teal/20 to-silver/10" />

              {/* Floating Elements */}
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                  className="w-48 h-48 border border-emerald/20 rounded-full"
                />
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
                  className="absolute w-64 h-64 border border-teal/20 rounded-full"
                />
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="absolute w-32 h-32 bg-emerald/20 rounded-full blur-2xl"
                />
              </div>

              {/* Center Icon */}
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="w-24 h-24 rounded-full bg-gradient-to-br from-emerald to-teal flex items-center justify-center shadow-2xl"
                >
                  <Sparkles className="w-12 h-12 text-charcoal" />
                </motion.div>
              </div>
            </motion.div>

            {/* Floating Cards */}
            {experiences.slice(2).map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.6 + index * 0.1 }}
                className={`absolute ${index === 0 ? '-left-8 top-1/4' : '-right-8 bottom-1/4'} glass-dark rounded-2xl p-6 max-w-xs`}
              >
                <div className="text-emerald mb-3">{exp.icon}</div>
                <h3 className="text-lg font-semibold mb-1">{exp.title}</h3>
                <p className="text-sm text-cream/60">{exp.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default RestaurantExperience;
