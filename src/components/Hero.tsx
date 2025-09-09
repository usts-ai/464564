import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { FaChevronDown } from 'react-icons/fa';

const Hero: React.FC = () => {
  const parallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleParallax = () => {
      if (!parallaxRef.current) return;
      const scrollY = window.scrollY;
      parallaxRef.current.style.transform = `translateY(${scrollY * 0.5}px)`;
    };

    window.addEventListener('scroll', handleParallax);
    return () => window.removeEventListener('scroll', handleParallax);
  }, []);

  const textVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delay: 0.2,
        staggerChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring', stiffness: 100, damping: 20 }
    }
  };

  return (
    <div className="relative h-screen overflow-hidden">
      {/* Background with parallax effect */}
      <div 
        ref={parallaxRef} 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `linear-gradient(to bottom, rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.9)), 
                          url('https://images.pexels.com/photos/5082566/pexels-photo-5082566.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          height: '120%',
          top: '-10%'
        }}
      />

      {/* Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="container mx-auto px-6">
          <motion.div 
            className="max-w-3xl mx-auto text-center"
            variants={textVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.h1 
              className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6"
              variants={itemVariants}
            >
              <span className="text-[#FFD700] drop-shadow-lg">Dice & Dragons</span>
              <br />
              <span className="mt-2 block">Bar à Thème Jeux de Rôle</span>
            </motion.h1>
            
            <motion.p 
              className="text-lg md:text-xl text-gray-200 mb-8"
              variants={itemVariants}
            >
              Plongez dans un univers fantastique, dégustez des boissons thématiques et
              partagez des aventures épiques entre passionnés à Lyon.
            </motion.p>
            
            <motion.div 
              className="flex flex-col sm:flex-row justify-center gap-4"
              variants={itemVariants}
            >
              <motion.button
                className="bg-[#8B0000] hover:bg-red-800 text-white px-8 py-3 rounded-full font-medium text-lg transition-colors duration-300"
                whileHover={{ scale: 1.05, boxShadow: '0 0 15px rgba(139, 0, 0, 0.7)' }}
                whileTap={{ scale: 0.95 }}
              >
                Réserver une table
              </motion.button>
              
              <motion.button
                className="bg-transparent border-2 border-[#FFD700] text-[#FFD700] hover:bg-[#FFD700] hover:text-[#1C1C1C] px-8 py-3 rounded-full font-medium text-lg transition-colors duration-300"
                whileHover={{ scale: 1.05, boxShadow: '0 0 15px rgba(255, 215, 0, 0.5)' }}
                whileTap={{ scale: 0.95 }}
              >
                Découvrir nos jeux
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-white text-center"
        initial={{ opacity: 0, y: -20 }}
        animate={{ 
          opacity: [0.4, 1, 0.4], 
          y: [0, 10, 0],
          transition: { 
            duration: 2,
            repeat: Infinity,
            repeatType: 'loop'
          }
        }}
      >
        <p className="text-sm mb-2">Défiler pour explorer</p>
        <FaChevronDown className="inline-block animate-bounce" />
      </motion.div>

      {/* Decorative D20 Dice */}
      <motion.div 
        className="absolute top-40 left-20 hidden lg:block"
        initial={{ rotate: 0 }}
        animate={{ 
          rotate: 360,
          transition: { 
            duration: 20, 
            repeat: Infinity,
            ease: "linear"
          }
        }}
      >
        <svg width="60" height="60" viewBox="0 0 100 100" fill="none">
          <polygon 
            points="50,5 95,40 75,90 25,90 5,40" 
            stroke="#FFD700" 
            strokeWidth="2" 
            fill="rgba(255, 215, 0, 0.1)"
            className="animate-glow"
          />
        </svg>
      </motion.div>

      <motion.div 
        className="absolute top-20 right-40 hidden lg:block"
        initial={{ rotate: 0 }}
        animate={{ 
          rotate: -360,
          transition: { 
            duration: 25, 
            repeat: Infinity,
            ease: "linear"
          }
        }}
      >
        <svg width="40" height="40" viewBox="0 0 100 100" fill="none">
          <polygon 
            points="50,5 95,40 75,90 25,90 5,40" 
            stroke="#FFD700" 
            strokeWidth="2" 
            fill="rgba(255, 215, 0, 0.1)"
            className="animate-glow"
          />
        </svg>
      </motion.div>
    </div>
  );
};

export default Hero;
