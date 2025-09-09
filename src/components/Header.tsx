import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaDiceD20, FaBars, FaTimes } from 'react-icons/fa';

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navVariants = {
    hidden: { opacity: 0, y: -50 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { 
        type: 'spring', 
        stiffness: 120, 
        damping: 20,
        staggerChildren: 0.1,
        delayChildren: 0.2
      } 
    }
  };

  const linkVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        type: 'spring', 
        stiffness: 300, 
        damping: 20 
      } 
    }
  };
  
  const logoVariants = {
    initial: { rotate: 0 },
    animate: { rotate: 360, transition: { duration: 2, repeat: Infinity, ease: "linear" } }
  };

  return (
    <motion.header 
      className={`fixed w-full z-50 ${
        scrolled 
          ? 'bg-[#1C1C1C] shadow-lg py-3' 
          : 'bg-transparent py-6'
      }`}
      initial="hidden"
      animate="visible"
      variants={navVariants}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <motion.div 
          className="flex items-center"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <motion.div
            variants={logoVariants}
            initial="initial"
            animate="animate"
            className="mr-3 text-[#FFD700]"
          >
            <FaDiceD20 className="w-8 h-8 animate-glow" />
          </motion.div>
          <h1 className="text-white text-xl md:text-2xl font-bold">
            <span className="text-[#FFD700]">Dice</span> & Dragons
          </h1>
        </motion.div>

        {/* Desktop Navigation */}
        <motion.nav className="hidden md:flex items-center space-x-8">
          {['Accueil', 'Menu', 'Événements', 'Jeux', 'Réservations', 'Contact'].map((item, index) => (
            <motion.a
              key={index}
              href={`#${item.toLowerCase()}`}
              className="text-white hover:text-[#FFD700] transition-colors duration-300"
              variants={linkVariants}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              {item}
            </motion.a>
          ))}
          <motion.button
            className="bg-[#8B0000] hover:bg-red-800 text-white px-6 py-2 rounded-full font-medium transition-colors duration-300"
            variants={linkVariants}
            whileHover={{ scale: 1.05, boxShadow: '0 0 15px rgba(139, 0, 0, 0.7)' }}
            whileTap={{ scale: 0.95 }}
          >
            Réserver
          </motion.button>
        </motion.nav>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <motion.button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-white p-2"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            {mobileMenuOpen ? (
              <FaTimes className="w-6 h-6" />
            ) : (
              <FaBars className="w-6 h-6" />
            )}
          </motion.button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <motion.div
          className="md:hidden bg-[#1C1C1C] shadow-xl"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="container mx-auto px-6 py-4 flex flex-col space-y-4">
            {['Accueil', 'Menu', 'Événements', 'Jeux', 'Réservations', 'Contact'].map((item, index) => (
              <motion.a
                key={index}
                href={`#${item.toLowerCase()}`}
                className="text-white hover:text-[#FFD700] py-2 block"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                onClick={() => setMobileMenuOpen(false)}
              >
                {item}
              </motion.a>
            ))}
            <motion.button
              className="bg-[#8B0000] hover:bg-red-800 text-white px-6 py-2 rounded-full font-medium transition-colors duration-300 w-full"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              Réserver
            </motion.button>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
};

export default Header;
