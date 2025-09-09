import React, { useState } from 'react';
import { motion } from 'framer-motion';

const categories = ['Tous', 'Jeux de Rôle', 'Jeux de Plateau', 'Jeux de Cartes', 'Jeux d\'Ambiance'];

const games = [
  {
    id: 1,
    name: 'Donjons & Dragons',
    category: 'Jeux de Rôle',
    image: 'https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
    description: 'Le plus emblématique des jeux de rôle sur table. Créez votre personnage et vivez des aventures épiques.'
  },
  {
    id: 2,
    name: 'Pathfinder',
    category: 'Jeux de Rôle',
    image: 'https://images.pexels.com/photos/5750001/pexels-photo-5750001.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
    description: 'Une alternative populaire à D&D avec un système de jeu plus tactique et des options de personnalisation avancées.'
  },
  {
    id: 3,
    name: 'Magic: The Gathering',
    category: 'Jeux de Cartes',
    image: 'https://images.pexels.com/photos/6686455/pexels-photo-6686455.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
    description: 'Le jeu de cartes à collectionner qui a révolutionné le genre. Constituez votre deck et affrontez d\'autres joueurs.'
  },
  {
    id: 4,
    name: 'Catan',
    category: 'Jeux de Plateau',
    image: 'https://images.pexels.com/photos/4691567/pexels-photo-4691567.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
    description: 'Un classique des jeux de plateau modernes. Collectez des ressources et développez votre colonie sur l\'île de Catan.'
  },
  {
    id: 5,
    name: 'Loup-Garou',
    category: 'Jeux d\'Ambiance',
    image: 'https://images.pexels.com/photos/5059589/pexels-photo-5059589.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
    description: 'Un jeu social où vous devez démasquer les loups-garous ou survivre en tant que l\'un d\'eux. Parfait pour les grandes groupes.'
  },
  {
    id: 6,
    name: 'L\'Appel de Cthulhu',
    category: 'Jeux de Rôle',
    image: 'https://images.pexels.com/photos/6331040/pexels-photo-6331040.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
    description: 'Explorez les mythes de Lovecraft dans ce jeu de rôle d\'horreur et d\'investigation psychologique.'
  },
  {
    id: 7,
    name: 'Pandemic',
    category: 'Jeux de Plateau',
    image: 'https://images.pexels.com/photos/4014896/pexels-photo-4014896.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
    description: 'Un jeu coopératif où vous devez sauver le monde d\'épidémies mortelles. Travaillez en équipe pour survivre.'
  },
  {
    id: 8,
    name: 'Codenames',
    category: 'Jeux d\'Ambiance',
    image: 'https://images.pexels.com/photos/7792859/pexels-photo-7792859.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
    description: 'Un jeu d\'association d\'idées où il faut faire deviner des mots à son équipe avec un seul indice.'
  }
];

const GameGallery: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('Tous');
  const [selectedGame, setSelectedGame] = useState<typeof games[0] | null>(null);

  const filteredGames = activeCategory === 'Tous' 
    ? games 
    : games.filter(game => game.category === activeCategory);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { 
      opacity: 1, 
      scale: 1, 
      transition: { 
        type: "spring" as const, 
        stiffness: 100 
      } 
    }
  };

  return (
    <section className="py-20 bg-[#1C1C1C]/10" id="jeux">
      <div className="container mx-auto px-6">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[#1C1C1C] mb-4">Notre collection de jeux</h2>
          <p className="max-w-2xl mx-auto text-lg text-gray-600">
            Découvrez notre vaste collection de jeux disponibles pour tous les types de joueurs,
            des novices aux vétérans.
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <motion.button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-full text-sm md:text-base transition-colors duration-300 ${
                activeCategory === category
                  ? 'bg-[#8B0000] text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {category}
            </motion.button>
          ))}
        </div>

        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {filteredGames.map((game) => (
            <motion.div
              key={game.id}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 cursor-pointer"
              variants={itemVariants}
              onClick={() => setSelectedGame(game)}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
            >
              <div className="relative h-48">
                <img 
                  src={game.image} 
                  alt={game.name} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4 bg-[#8B0000] text-white text-xs px-2 py-1 rounded">
                  {game.category}
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-bold text-xl text-[#1C1C1C] mb-2">{game.name}</h3>
                <p className="text-gray-600 text-sm line-clamp-2">{game.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Game Modal */}
        {selectedGame && (
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center p-4 z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedGame(null)}
          >
            <motion.div
              className="bg-white rounded-xl max-w-2xl w-full overflow-hidden"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative h-64">
                <img 
                  src={selectedGame.image} 
                  alt={selectedGame.name} 
                  className="w-full h-full object-cover"
                />
                <button 
                  className="absolute top-4 right-4 bg-black bg-opacity-50 text-white w-8 h-8 rounded-full flex items-center justify-center"
                  onClick={() => setSelectedGame(null)}
                >
                  ✕
                </button>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-2xl text-[#1C1C1C]">{selectedGame.name}</h3>
                  <span className="bg-[#8B0000] text-white text-xs px-2 py-1 rounded">
                    {selectedGame.category}
                  </span>
                </div>
                <p className="text-gray-600 mb-6">{selectedGame.description}</p>
                <div className="flex justify-end">
                  <motion.button
                    className="bg-[#8B0000] hover:bg-red-800 text-white px-6 py-2 rounded-full font-medium transition-colors duration-300"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedGame(null)}
                  >
                    Fermer
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default GameGallery;
