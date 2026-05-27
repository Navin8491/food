import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, Star, ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Alexandra Chen',
    role: 'Food Critic, Gourmet Magazine',
    rating: 5,
    text: 'NOVA isn\'t just a restaurant—it\'s a culinary revelation. Every dish tells a story, every bite is a journey. The wagyu tartare alone is worth the trip across continents.',
    image: 'AC',
  },
  {
    id: 2,
    name: 'James Morrison',
    role: 'Executive Chef, Michelin 3-Star',
    rating: 5,
    text: 'The attention to detail at NOVA is unparalleled. From the plating to the flavor profiles, everything is executed with precision and passion. Truly world-class cuisine.',
    image: 'JM',
  },
  {
    id: 3,
    name: 'Sophia Laurent',
    role: 'Luxury Travel Blogger',
    rating: 5,
    text: 'I\'ve dined at the finest establishments worldwide, and NOVA stands among the elite. The ambiance, the service, the food—it\'s an experience that lingers in your memory.',
    image: 'SL',
  },
];

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const nextTestimonial = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const timer = setInterval(nextTestimonial, 6000);
    return () => clearInterval(timer);
  }, []);

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 100 : -100,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 100 : -100,
      opacity: 0,
    }),
  };

  return (
    <section className="relative py-32 px-4 overflow-hidden bg-gradient-to-b from-[#0c0f10] via-[#0e1113] to-charcoal">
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
            What People Say
          </motion.span>
          <h2 className="text-5xl md:text-7xl font-display font-bold mb-6">
            Guest <span className="gradient-text">Stories</span>
          </h2>
        </motion.div>
        <div className="relative max-w-4xl mx-auto">
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={currentIndex}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.5, ease: 'easeInOut' }}
              className="glass-dark rounded-3xl p-8 md:p-12 relative overflow-hidden"
            >
              <motion.div
                animate={{ rotate: [0, 5, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute top-8 left-8 text-emerald/20"
              >
                <Quote className="w-16 h-16" />
              </motion.div>
              <div className="relative z-10">
                <div className="flex gap-1 mb-6">
                  {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-emerald text-emerald" />
                  ))}
                </div>
                <p className="text-xl md:text-2xl text-cream/90 leading-relaxed mb-8 font-light">
                  "{testimonials[currentIndex].text}"
                </p>
                <div className="flex items-center gap-4">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="w-14 h-14 rounded-full bg-gradient-to-br from-emerald to-teal flex items-center justify-center text-charcoal font-bold text-lg"
                  >
                    {testimonials[currentIndex].image}
                  </motion.div>
                  <div>
                    <h4 className="font-semibold text-lg">{testimonials[currentIndex].name}</h4>
                    <p className="text-cream/60 text-sm">{testimonials[currentIndex].role}</p>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-emerald/20 rounded-full blur-3xl" />
            </motion.div>
          </AnimatePresence>
          <div className="flex justify-center gap-4 mt-8">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={prevTestimonial}
              className="w-12 h-12 rounded-full glass flex items-center justify-center text-emerald hover:bg-emerald hover:text-charcoal transition-all"
            >
              <ChevronLeft className="w-6 h-6" />
            </motion.button>
            <div className="flex items-center gap-2">
              {testimonials.map((_, index) => (
                <motion.button
                  key={index}
                  onClick={() => {
                    setDirection(index > currentIndex ? 1 : -1);
                    setCurrentIndex(index);
                  }}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentIndex ? 'bg-emerald w-8' : 'bg-cream/30'
                  }`}
                />
              ))}
            </div>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={nextTestimonial}
              className="w-12 h-12 rounded-full glass flex items-center justify-center text-emerald hover:bg-emerald hover:text-charcoal transition-all"
            >
              <ChevronRight className="w-6 h-6" />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
