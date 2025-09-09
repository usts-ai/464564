import React from 'react';
import { motion } from 'framer-motion';
import { FaDiceD20, FaGlassCheers, FaUsers, FaCalendarAlt } from 'react-icons/fa';

const featuresList = [
  {
    icon: <FaDiceD20 className="h-8 w-8 text-[#FFD700]" />,
    title: "Collection de Jeux",
    description: "Plus de 200 jeux de rôle, de plateau et de cartes à découvrir dans notre espace ludique."
  },
  {
    icon: <FaGlassCheers className="h-8 w-8 text-[#FFD700]" />,
    title: "Boissons Thématiques",
    description: "Cocktails inspirés des univers fantastiques et boissons non-alcoolisées créatives."
  },
  {
    icon: <FaUsers className="h-8 w-8 text-[#FFD700]" />,
    title: "Communauté Passionnée",
    description: "Rencontrez d'autres joueurs, partagez vos expériences et créez des liens autour de vos passions."
  },
  {
    icon: <FaCalendarAlt className="h-8 w-8 text-[#FFD700]" />,
    title: "Événements Réguliers",
    description: "Tournois, sessions d'initiation, soirées thématiques et rencontres avec des auteurs de jeux."
  }
];

const Features: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 20
      }
    }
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
          <h2 className="text-3xl md:text-4xl font-bold text-[#1C1C1C] mb-4">Un lieu unique pour les amateurs de jeux</h2>
          <p className="max-w-2xl mx-auto text-lg text-gray-600">
            Dice & Dragons n'est pas seulement un bar, c'est un portail vers des mondes fantastiques
            où chaque visite est une nouvelle aventure.
          </p>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {featuresList.map((feature, index) => (
            <motion.div 
              key={index}
              className="bg-white rounded-lg p-6 shadow-lg hover:shadow-xl transition-shadow duration-300"
              variants={itemVariants}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
            >
              <div className="bg-[#1C1C1C] rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-[#8B0000] mb-3">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Features;
