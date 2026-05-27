import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { gsap } from 'gsap';
import { ArrowRight, Sparkles, Utensils } from 'lucide-react';

const Hero = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -150]);
  const scale = useTransform(scrollY, [0, 500], [1, 0.8]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      setMousePosition({
        x: ((e.clientX - rect.left) / rect.width) * 100,
        y: ((e.clientY - rect.top) / rect.height) * 100,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const letters = 'NOVA'.split('');
  const subtitle = 'Where Culinary Art Meets Tomorrow'.split('');

  return (
    <motion.section
      ref={containerRef}
      style={{ y: y1, scale, opacity }}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-charcoal via-[#0d0d0d] to-charcoal"
    >
      {/* Dynamic Background Lighting */}
      <div
        className="absolute inset-0 transition-all duration-1000 ease-out"
        style={{
          background: `radial-gradient(circle at ${mousePosition.x}% ${mousePosition.y}%, rgba(16, 185, 129, 0.08) 0%, transparent 50%)`,
        }}
      />

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-emerald/30 rounded-full"
            initial={{
              x: Math.random() * 100 + '%',
              y: Math.random() * 100 + '%',
              opacity: 0,
            }}
            animate={{
              y: [0, -100, 0],
              x: [0, Math.random() * 50 - 25, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: Math.random() * 5 + 5,
              repeat: Infinity,
              delay: Math.random() * 3,
            }}
          />
        ))}
      </div>

      {/* Kinetic Typography Background */}
      <div className="absolute inset-0 flex items-center justify-center overflow-hidden opacity-5">
        <motion.div
          animate={{ x: ['-50%', '0%', '-50%'] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          className="whitespace-nowrap"
        >
          <span className="text-[15vw] font-bold font-display text-cream/20 tracking-wider">
            PREMIUM DINING • FRESH EXPERIENCE • MODERN TASTE • LUXURY CUISINE •
          </span>
        </motion.div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 text-center px-4 max-w-7xl mx-auto">
        {/* Decorative Elements */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="flex items-center justify-center gap-4 mb-8"
        >
          <div className="w-16 h-px bg-gradient-to-r from-transparent to-emerald" />
          <Sparkles className="w-5 h-5 text-emerald" />
          <div className="w-16 h-px bg-gradient-to-l from-transparent to-emerald" />
        </motion.div>

        {/* Main Title */}
        <motion.h1
          className="text-[12vw] md:text-[10vw] font-bold font-display leading-none mb-6"
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
        >
          {letters.map((letter, index) => (
            <motion.span
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: 0.8 + index * 0.1,
                ease: 'easeOut',
              }}
              className="inline-block hover:text-emerald transition-colors duration-300"
            >
              {letter}
            </motion.span>
          ))}
        </motion.h1>

        {/* Subtitle with Letter Animation */}
        <motion.div
          className="text-lg md:text-2xl text-cream/70 mb-12 tracking-wide"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
        >
          {subtitle.map((char, index) => (
            <motion.span
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: 1.5 + index * 0.03,
                ease: 'easeOut',
              }}
              className="inline-block"
            >
              {char === ' ' ? '\u00A0' : char}
            </motion.span>
          ))}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 items-center justify-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 2 }}
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group relative px-8 py-4 bg-emerald text-charcoal font-semibold rounded-full overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-emerald to-teal opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <span className="relative flex items-center gap-2">
              Reserve a Table
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 border border-cream/20 rounded-full hover:border-emerald/50 hover:bg-emerald/5 transition-all duration-300"
          >
            <span className="flex items-center gap-2">
              <Utensils className="w-4 h-4" />
              Explore Menu
            </span>
          </motion.button>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-12 left-1/2 -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 10, 0] }}
          transition={{ duration: 2, delay: 2.5, repeat: Infinity }}
        >
          <div className="w-6 h-10 border-2 border-cream/30 rounded-full flex justify-center pt-2">
            <div className="w-1 h-2 bg-emerald rounded-full" />
          </div>
        </motion.div>
      </div>

      {/* Floating Food Images */}
      <motion.div style={{ y: y2 }} className="absolute right-10 top-1/4 hidden lg:block">
        <motion.div
          animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 6, repeat: Infinity }}
          className="w-48 h-48 rounded-2xl overflow-hidden glass-dark shadow-2xl"
        >
          <div className="w-full h-full bg-gradient-to-br from-emerald/20 to-teal/20 flex items-center justify-center">
            <Utensils className="w-16 h-16 text-emerald/50" />
          </div>
        </motion.div>
      </motion.div>

      <motion.div
        style={{ y: useTransform(scrollY, [0, 500], [0, -100]) }}
        className="absolute left-10 bottom-1/4 hidden lg:block"
      >
        <motion.div
          animate={{ y: [0, 20, 0], rotate: [0, -5, 0] }}
          transition={{ duration: 7, repeat: Infinity }}
          className="w-40 h-40 rounded-2xl overflow-hidden glass-dark shadow-2xl"
        >
          <div className="w-full h-full bg-gradient-to-br from-teal/20 to-silver/20 flex items-center justify-center">
            <Sparkles className="w-14 h-14 text-teal/50" />
          </div>
        </motion.div>
      </motion.div>
    </motion.section>
  );
};

export default Hero;
