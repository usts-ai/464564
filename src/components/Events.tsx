import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaCalendar, FaClock, FaUserFriends, FaChevronRight, FaChevronLeft } from 'react-icons/fa';

const eventsList = [
  {
    id: 1,
    title: "Soirée D&D 5e",
    image: "https://images.pexels.com/photos/7991664/pexels-photo-7991664.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260",
    date: "25 Septembre 2025",
    time: "19h00 - 23h00",
    capacity: "6-10 personnes",
    description: "Rejoignez notre maître du jeu expérimenté pour une aventure épique dans le monde de Donjons & Dragons. Parfait pour débutants et vétérans !"
  },
  {
    id: 2,
    title: "Tournoi de Magic: The Gathering",
    image: "https://images.pexels.com/photos/6886154/pexels-photo-6886154.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260",
    date: "2 Octobre 2025",
    time: "14h00 - 20h00",
    capacity: "16-32 personnes",
    description: "Affrontez d'autres joueurs dans un tournoi amical de Magic. Format Standard, lots à gagner pour les meilleurs joueurs !"
  },
  {
    id: 3,
    title: "Atelier création de personnage",
    image: "https://images.pexels.com/photos/8198715/pexels-photo-8198715.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260",
    date: "10 Octobre 2025",
    time: "16h00 - 18h30",
    capacity: "12 personnes max",
    description: "Apprenez à créer des personnages mémorables pour vos jeux de rôle. Conseils d'écriture et astuces de roleplay par des MJ experts."
  },
  {
    id: 4,
    title: "Nuit du Jeu de Rôle",
    image: "https://images.pexels.com/photos/7504837/pexels-photo-7504837.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260",
    date: "15 Octobre 2025",
    time: "20h00 - 02h00",
    capacity: "25 personnes max",
    description: "Une nuit complète dédiée aux jeux de rôle ! Plusieurs tables, plusieurs univers, une expérience immersive inoubliable."
  }
];

const Events: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const nextSlide = () => {
    setDirection(1);
    setCurrentIndex((prevIndex) => (prevIndex + 1) % eventsList.length);
  };

  const prevSlide = () => {
    setDirection(-1);
    setCurrentIndex((prevIndex) => (prevIndex - 1 + eventsList.length) % eventsList.length);
  };

  const variants = {
    enter: (direction: number) => {
      return {
        x: direction > 0 ? 1000 : -1000,
        opacity: 0
      };
    },
    center: {
      x: 0,
      opacity: 1
    },
    exit: (direction: number) => {
      return {
        x: direction < 0 ? 1000 : -1000,
        opacity: 0
      };
    }
  };

  const swipeConfidenceThreshold = 10000;
  const swipePower = (offset: number, velocity: number) => {
    return Math.abs(offset) * velocity;
  };

  const iconVariants = {
    initial: { scale: 1 },
    hover: { scale: 1.2, transition: { duration: 0.2 } }
  };

  return (
    <section className="py-20 bg-[#1C1C1C] text-white" id="evenements">
      <div className="container mx-auto px-6">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Événements à venir</h2>
          <p className="max-w-2xl mx-auto text-lg text-gray-300">
            Découvrez notre calendrier d'événements exclusifs et réservez votre place pour des expériences inoubliables.
          </p>
        </motion.div>

        <div className="relative max-w-5xl mx-auto overflow-hidden">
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
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={1}
              onDragEnd={(e, { offset, velocity }) => {
                const swipe = swipePower(offset.x, velocity.x);
                if (swipe < -swipeConfidenceThreshold) {
                  nextSlide();
                } else if (swipe > swipeConfidenceThreshold) {
                  prevSlide();
                }
              }}
              className="w-full"
            >
              <div className="bg-[#2A2A2A] rounded-xl overflow-hidden shadow-2xl">
                <div className="flex flex-col md:flex-row">
                  <div className="md:w-1/2">
                    <div className="relative h-64 md:h-full">
                      <img 
                        src={eventsList[currentIndex].image} 
                        alt={eventsList[currentIndex].title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end">
                        <div className="p-6">
                          <h3 className="text-2xl font-bold text-white mb-2">{eventsList[currentIndex].title}</h3>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="md:w-1/2 p-6 md:p-8">
                    <div className="flex flex-col h-full justify-between">
                      <div>
                        <div className="flex flex-col space-y-4 mb-6">
                          <div className="flex items-center">
                            <FaCalendar className="text-[#FFD700] mr-3" />
                            <span>{eventsList[currentIndex].date}</span>
                          </div>
                          <div className="flex items-center">
                            <FaClock className="text-[#FFD700] mr-3" />
                            <span>{eventsList[currentIndex].time}</span>
                          </div>
                          <div className="flex items-center">
                            <FaUserFriends className="text-[#FFD700] mr-3" />
                            <span>{eventsList[currentIndex].capacity}</span>
                          </div>
                        </div>
                        <p className="text-gray-300 mb-6">{eventsList[currentIndex].description}</p>
                      </div>
                      <motion.button
                        className="bg-[#8B0000] hover:bg-red-800 text-white px-6 py-3 rounded-full font-medium transition-colors duration-300 w-full md:w-auto text-center"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        Réserver ma place
                      </motion.button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <motion.div
            className="absolute top-1/2 left-4 -translate-y-1/2 z-10 bg-black/50 rounded-full p-2 cursor-pointer"
            variants={iconVariants}
            initial="initial"
            whileHover="hover"
            onClick={prevSlide}
          >
            <FaChevronLeft className="text-white text-xl" />
          </motion.div>

          <motion.div
            className="absolute top-1/2 right-4 -translate-y-1/2 z-10 bg-black/50 rounded-full p-2 cursor-pointer"
            variants={iconVariants}
            initial="initial"
            whileHover="hover"
            onClick={nextSlide}
          >
            <FaChevronRight className="text-white text-xl" />
          </motion.div>
        </div>

        <div className="flex justify-center mt-6">
          {eventsList.map((_, index) => (
            <button
              key={index}
              className={`w-3 h-3 mx-1 rounded-full ${
                index === currentIndex ? 'bg-[#FFD700]' : 'bg-gray-500'
              }`}
              onClick={() => {
                setDirection(index > currentIndex ? 1 : -1);
                setCurrentIndex(index);
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Events;
