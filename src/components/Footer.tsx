import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Instagram, Facebook, Twitter, Linkedin, ArrowUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative py-20 px-4 bg-gradient-to-b from-charcoal to-[#050505] overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-4xl font-display font-bold gradient-text mb-4">NOVA</h3>
            <p className="text-cream/60 mb-6 leading-relaxed">
              Where culinary art meets tomorrow. Experience dining redefined.
            </p>
            <div className="flex gap-4">
              {[Instagram, Facebook, Twitter, Linkedin].map((Icon, index) => (
                <motion.a
                  key={index}
                  href="#"
                  whileHover={{ scale: 1.1, y: -5 }}
                  className="w-10 h-10 rounded-full glass flex items-center justify-center text-emerald hover:bg-emerald hover:text-charcoal transition-all duration-300"
                >
                  <Icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {['About Us', 'Our Menu', 'Reservations', 'Private Events', 'Careers', 'Contact'].map((link, index) => (
                <li key={index}>
                  <motion.a
                    href="#"
                    whileHover={{ x: 10 }}
                    className="text-cream/60 hover:text-emerald transition-colors block"
                  >
                    {link}
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h4 className="text-lg font-semibold mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-emerald flex-shrink-0 mt-1" />
                <span className="text-cream/60">
                  123 Luxury Avenue<br />
                  Manhattan, NY 10001
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-emerald flex-shrink-0" />
                <a href="tel:+1234567890" className="text-cream/60 hover:text-emerald transition-colors">
                  +1 (234) 567-890
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-emerald flex-shrink-0" />
                <a href="mailto:info@nova.com" className="text-cream/60 hover:text-emerald transition-colors">
                  info@nova.com
                </a>
              </li>
            </ul>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <h4 className="text-lg font-semibold mb-6">Opening Hours</h4>
            <ul className="space-y-3">
              <li className="flex justify-between">
                <span className="text-cream/60">Monday - Friday</span>
                <span className="text-emerald">6PM - 11PM</span>
              </li>
              <li className="flex justify-between">
                <span className="text-cream/60">Saturday</span>
                <span className="text-emerald">5PM - 12AM</span>
              </li>
              <li className="flex justify-between">
                <span className="text-cream/60">Sunday</span>
                <span className="text-emerald">5PM - 10PM</span>
              </li>
            </ul>
          </motion.div>
        </div>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="border-t border-cream/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4"
        >
          <p className="text-cream/40 text-sm">
            © 2025 NOVA Restaurant. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="text-cream/40 hover:text-emerald transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-cream/40 hover:text-emerald transition-colors">
              Terms of Service
            </a>
          </div>
          <motion.button
            onClick={scrollToTop}
            whileHover={{ scale: 1.1, y: -5 }}
            whileTap={{ scale: 0.9 }}
            className="w-12 h-12 rounded-full bg-emerald text-charcoal flex items-center justify-center shadow-lg shadow-emerald/30"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
