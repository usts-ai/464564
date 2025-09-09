import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Reservation: React.FC = () => {
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [partySize, setPartySize] = useState<string>('');

  // Dates disponibles pour les 7 prochains jours
  const availableDates = Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() + i);
    return date.toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric', month: 'short' });
  });

  // Horaires disponibles
  const availableTimes = ['18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00', '21:30'];

  // Tailles de groupe
  const partySizes = ['1', '2', '3', '4', '5', '6+'];

  const buttonVariants = {
    hover: { scale: 1.05 },
    tap: { scale: 0.95 }
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        duration: 0.8,
        when: "beforeChildren" as const,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { type: "spring" as const, stiffness: 100 }
    }
  };

  return (
    <section className="py-20 bg-[#8B0000] text-white relative" id="reservations">
      {/* Dice decorations */}
      <motion.div 
        className="absolute top-10 left-10 hidden lg:block"
        initial={{ rotate: 0 }}
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      >
        <svg width="80" height="80" viewBox="0 0 100 100" fill="none">
          <polygon 
            points="50,0 100,25 100,75 50,100 0,75 0,25" 
            stroke="#FFD700" 
            strokeWidth="2" 
            fill="rgba(255, 215, 0, 0.1)"
          />
        </svg>
      </motion.div>

      <motion.div 
        className="absolute bottom-10 right-10 hidden lg:block"
        initial={{ rotate: 0 }}
        animate={{ rotate: -360 }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
      >
        <svg width="60" height="60" viewBox="0 0 100 100" fill="none">
          <polygon 
            points="50,0 100,50 50,100 0,50" 
            stroke="#FFD700" 
            strokeWidth="2" 
            fill="rgba(255, 215, 0, 0.1)"
          />
        </svg>
      </motion.div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Réservez votre table</h2>
          <p className="max-w-2xl mx-auto text-lg text-[#FFD700]">
            Assurez-vous d'avoir une place pour votre prochaine aventure. Réservez une table ou inscrivez-vous à un événement.
          </p>
        </motion.div>

        <motion.div 
          className="max-w-4xl mx-auto bg-white rounded-xl shadow-2xl overflow-hidden"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="p-8 text-[#1C1C1C]">
              <motion.h3 
                className="text-2xl font-bold mb-6 text-[#8B0000]"
                variants={itemVariants}
              >
                Détails de la réservation
              </motion.h3>
              
              <motion.div className="space-y-6" variants={itemVariants}>
                <div>
                  <label className="block text-gray-700 mb-2">Date</label>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {availableDates.map((date, index) => (
                      <motion.button
                        key={index}
                        className={`py-2 px-3 text-sm rounded-lg ${
                          selectedDate === date
                            ? 'bg-[#8B0000] text-white'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                        onClick={() => setSelectedDate(date)}
                        variants={buttonVariants}
                        whileHover="hover"
                        whileTap="tap"
                      >
                        {date}
                      </motion.button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">Heure</label>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {availableTimes.map((time, index) => (
                      <motion.button
                        key={index}
                        className={`py-2 px-4 text-sm rounded-lg ${
                          selectedTime === time
                            ? 'bg-[#8B0000] text-white'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                        onClick={() => setSelectedTime(time)}
                        variants={buttonVariants}
                        whileHover="hover"
                        whileTap="tap"
                      >
                        {time}
                      </motion.button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">Nombre de personnes</label>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {partySizes.map((size, index) => (
                      <motion.button
                        key={index}
                        className={`py-2 px-4 text-sm rounded-lg ${
                          partySize === size
                            ? 'bg-[#8B0000] text-white'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                        onClick={() => setPartySize(size)}
                        variants={buttonVariants}
                        whileHover="hover"
                        whileTap="tap"
                      >
                        {size}
                      </motion.button>
                    ))}
                  </div>
                </div>

                <motion.button
                  className="w-full bg-[#8B0000] hover:bg-red-800 text-white py-3 rounded-lg font-medium transition-colors duration-300"
                  variants={buttonVariants}
                  whileHover="hover"
                  whileTap="tap"
                >
                  Confirmer la réservation
                </motion.button>
              </motion.div>
            </div>
            <div 
              className="hidden md:block relative" 
              style={{ 
                backgroundImage: `url('https://images.pexels.com/photos/5082584/pexels-photo-5082584.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260')`, 
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }}
            >
              <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                <div className="p-8 text-center">
                  <h3 className="text-2xl font-bold text-[#FFD700] mb-3">Aventurez-vous à</h3>
                  <h2 className="text-3xl font-bold text-white mb-4">Dice & Dragons</h2>
                  <p className="text-gray-300">
                    Le premier bar à thème jeux de rôle de Lyon
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Reservation;
