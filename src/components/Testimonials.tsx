import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaQuoteLeft, FaStar, FaChevronRight, FaChevronLeft } from 'react-icons/fa';

const testimonials = [
  {
    id: 1,
    name: 'Sophie Laurent',
    role: 'Joueuse de D&D',
    image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    stars: 5,
    content: "J'ai découvert Dice & Dragons il y a trois mois et c'est devenu mon repère ! L'ambiance y est exceptionnelle et les maîtres du jeu sont toujours disponibles pour aider les débutants comme moi. Les cocktails thématiques sont un vrai plus !"
  },
  {
    id: 2,
    name: 'Thomas Mercier',
    role: 'Organisateur de tournois',
    image: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    stars: 5,
    content: "Ce bar est une révélation pour la communauté des joueurs de Lyon ! J'y organise régulièrement des événements et l'équipe est toujours au top. Le système de réservation en ligne est pratique et l'espace est parfaitement adapté pour les jeux."
  },
  {
    id: 3,
    name: 'Émilie Dubois',
    role: 'Passionnée de jeux de plateau',
    image: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    stars: 4,
    content: "L'endroit idéal pour rencontrer d'autres joueurs ! La collection de jeux est impressionnante et constamment mise à jour. Les soirées thématiques sont toujours mémorables et l'ambiance est parfaite pour s'immerger dans nos univers préférés."
  },
  {
    id: 4,
    name: 'Lucas Martin',
    role: 'Joueur de Magic: The Gathering',
    image: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    stars: 5,
    content: "En tant que joueur compétitif de Magic, je recherchais un lieu accueillant pour pratiquer et rencontrer d'autres passionnés. Dice & Dragons répond parfaitement à ce besoin ! Les tournois sont bien organisés et l'atmosphère est conviviale."
  }
];

const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length);
  };

  const variants = {
    enter: (direction: number) => {
      return {
        x: direction > 0 ? 500 : -500,
        opacity: 0
      };
    },
    center: {
      x: 0,
      opacity: 1
    },
    exit: (direction: number) => {
      return {
        x: direction < 0 ? 500 : -500,
        opacity: 0
      };
    }
  };

  const [direction, setDirection] = useState(0);

  const handleNext = () => {
    setDirection(1);
    nextTestimonial();
  };

  const handlePrev = () => {
    setDirection(-1);
    prevTestimonial();
  };

  return (
    <section className="py-20 bg-[#FAF3E0]">
      <div className="container mx-auto px-6">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[#1C1C1C] mb-4">Ce que disent nos aventuriers</h2>
          <p className="max-w-2xl mx-auto text-lg text-gray-600">
            Découvrez les expériences de notre communauté de joueurs passionnés.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto relative">
          <div className="relative overflow-hidden h-[400px] md:h-[350px]">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: "spring", stiffness: 300, damping: 30 },
                  opacity: { duration: 0.2 }
                }}
                className="absolute w-full h-full"
              >
                <div className="bg-white rounded-xl p-8 md:p-12 shadow-lg">
                  <FaQuoteLeft className="text-4xl text-[#FFD700] mb-6" />
                  
                  <p className="text-lg md:text-xl text-gray-700 italic mb-8">
                    "{testimonials[currentIndex].content}"
                  </p>
                  
                  <div className="flex flex-col md:flex-row md:items-center justify-between">
                    <div className="flex items-center mb-4 md:mb-0">
                      <img 
                        src={testimonials[currentIndex].image} 
                        alt={testimonials[currentIndex].name}
                        className="w-14 h-14 rounded-full object-cover mr-4" 
                      />
                      <div>
                        <h4 className="font-bold text-lg text-[#1C1C1C]">{testimonials[currentIndex].name}</h4>
                        <p className="text-gray-500">{testimonials[currentIndex].role}</p>
                      </div>
                    </div>
                    
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <FaStar 
                          key={i} 
                          className={`${
                            i < testimonials[currentIndex].stars
                              ? 'text-[#FFD700]'
                              : 'text-gray-300'
                          } text-xl`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex justify-between mt-8">
            <motion.button
              onClick={handlePrev}
              className="bg-[#8B0000] hover:bg-red-800 text-white w-12 h-12 rounded-full flex items-center justify-center"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <FaChevronLeft />
            </motion.button>

            <div className="flex items-center space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setDirection(index > currentIndex ? 1 : -1);
                    setCurrentIndex(index);
                  }}
                  className={`w-3 h-3 rounded-full ${
                    currentIndex === index ? 'bg-[#8B0000]' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>

            <motion.button
              onClick={handleNext}
              className="bg-[#8B0000] hover:bg-red-800 text-white w-12 h-12 rounded-full flex items-center justify-center"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <FaChevronRight />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
