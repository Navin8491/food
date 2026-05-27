import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Hero from './components/Hero';
import FoodShowcase from './components/FoodShowcase';
import RestaurantExperience from './components/RestaurantExperience';
import MenuSection from './components/MenuSection';
import StatsSection from './components/StatsSection';
import Testimonials from './components/Testimonials';
import Gallery from './components/Gallery';
import Footer from './components/Footer';
import { initLenis } from './lib/lenis';
import './App.css';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const [loading, setLoading] = useState(true);
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initialize Lenis smooth scroll
    const lenis = initLenis();

    // Simulate loading for cinematic intro
    setTimeout(() => {
      setLoading(false);
    }, 2500);

    // Custom cursor movement
    const handleMouseMove = (e: MouseEvent) => {
      setCursorPosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      lenis.destroy();
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <>
      {/* Loading Screen */}
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1, ease: 'easeInOut' }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal"
        >
          <div className="text-center">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="text-6xl md:text-8xl font-bold text-cream tracking-wider"
            >
              NOVA
            </motion.div>
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: 200 }}
              transition={{ duration: 1.5, delay: 0.5, ease: 'easeInOut' }}
              className="h-0.5 bg-emerald mx-auto mt-6"
            />
          </div>
        </motion.div>
      )}

      {/* Custom Cursor */}
      <div
        ref={cursorRef}
        className="fixed pointer-events-none z-50 hidden md:block"
        style={{
          left: cursorPosition.x,
          top: cursorPosition.y,
          transform: 'translate(-50%, -50%)',
        }}
      >
        <div className="w-12 h-12 rounded-full border-2 border-emerald/50 mix-blend-difference" />
        <div className="absolute inset-0 w-12 h-12 rounded-full bg-emerald/10 blur-xl" />
      </div>

      {/* Ambient Light Effect */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-teal/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-silver/5 rounded-full blur-3xl" />
      </div>

      {/* Main Content */}
      <div className={`relative z-10 ${loading ? 'opacity-0' : 'opacity-100'} transition-opacity duration-1000`}>
        <Hero />
        <FoodShowcase />
        <RestaurantExperience />
        <MenuSection />
        <StatsSection />
        <Testimonials />
        <Gallery />
        <Footer />
      </div>
    </>
  );
}

export default App;
