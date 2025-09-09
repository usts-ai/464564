import React from 'react';
import { motion } from 'framer-motion';
import { FaDiceD20, FaFacebookF, FaTwitter, FaInstagram, FaDiscord, FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from 'react-icons/fa';

const Footer: React.FC = () => {
  const socialLinks = [
    { icon: <FaFacebookF />, url: '#', label: 'Facebook' },
    { icon: <FaTwitter />, url: '#', label: 'Twitter' },
    { icon: <FaInstagram />, url: '#', label: 'Instagram' },
    { icon: <FaDiscord />, url: '#', label: 'Discord' }
  ];

  const quickLinks = [
    { name: 'Accueil', url: '#' },
    { name: 'Menu', url: '#menu' },
    { name: 'Événements', url: '#evenements' },
    { name: 'Jeux', url: '#jeux' },
    { name: 'Réservations', url: '#reservations' },
    { name: 'Contact', url: '#contact' }
  ];

  const linkVariants = {
    hover: {
      scale: 1.1,
      color: "#FFD700",
      transition: { duration: 0.2 }
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { duration: 0.5 }
    }
  };

  return (
    <footer className="bg-[#1C1C1C] text-white" id="contact">
      <div className="container mx-auto px-6">
        <div className="pt-16 pb-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo & Description */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div variants={itemVariants} className="flex items-center mb-4">
              <FaDiceD20 className="w-8 h-8 text-[#FFD700] mr-3 animate-glow" />
              <h3 className="text-xl font-bold">
                <span className="text-[#FFD700]">Dice</span> & Dragons
              </h3>
            </motion.div>
            <motion.p variants={itemVariants} className="text-gray-400 mb-6">
              Le premier bar à thème jeux de rôle à Lyon. Un lieu unique où la fantasy rencontre la convivialité.
            </motion.p>
            <motion.div variants={itemVariants} className="flex space-x-4">
              {socialLinks.map((link, index) => (
                <motion.a
                  key={index}
                  href={link.url}
                  aria-label={link.label}
                  className="bg-gray-800 hover:bg-[#8B0000] w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-300"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {link.icon}
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* Links */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.h4 variants={itemVariants} className="text-lg font-bold mb-4">Liens rapides</motion.h4>
            <motion.ul variants={containerVariants} className="space-y-2">
              {quickLinks.map((link, index) => (
                <motion.li key={index} variants={itemVariants}>
                  <motion.a
                    href={link.url}
                    className="text-gray-400 hover:text-[#FFD700] transition-colors duration-300"
                    variants={linkVariants}
                    whileHover="hover"
                  >
                    {link.name}
                  </motion.a>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.h4 variants={itemVariants} className="text-lg font-bold mb-4">Contact</motion.h4>
            <motion.ul variants={containerVariants} className="space-y-4">
              <motion.li variants={itemVariants} className="flex items-start">
                <FaMapMarkerAlt className="text-[#FFD700] mt-1 mr-3" />
                <span className="text-gray-400">15 rue de la République<br />69001 Lyon, France</span>
              </motion.li>
              <motion.li variants={itemVariants} className="flex items-center">
                <FaPhoneAlt className="text-[#FFD700] mr-3" />
                <span className="text-gray-400">04 78 XX XX XX</span>
              </motion.li>
              <motion.li variants={itemVariants} className="flex items-center">
                <FaEnvelope className="text-[#FFD700] mr-3" />
                <span className="text-gray-400">contact@dice-dragons.fr</span>
              </motion.li>
            </motion.ul>
          </motion.div>

          {/* Hours */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.h4 variants={itemVariants} className="text-lg font-bold mb-4">Horaires d'ouverture</motion.h4>
            <motion.ul variants={containerVariants} className="space-y-2">
              <motion.li variants={itemVariants} className="flex justify-between">
                <span className="text-gray-400">Lundi - Mercredi</span>
                <span className="text-[#FFD700]">17:00 - 00:00</span>
              </motion.li>
              <motion.li variants={itemVariants} className="flex justify-between">
                <span className="text-gray-400">Jeudi - Vendredi</span>
                <span className="text-[#FFD700]">17:00 - 02:00</span>
              </motion.li>
              <motion.li variants={itemVariants} className="flex justify-between">
                <span className="text-gray-400">Samedi</span>
                <span className="text-[#FFD700]">14:00 - 02:00</span>
              </motion.li>
              <motion.li variants={itemVariants} className="flex justify-between">
                <span className="text-gray-400">Dimanche</span>
                <span className="text-[#FFD700]">14:00 - 00:00</span>
              </motion.li>
            </motion.ul>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-500 text-sm mb-4 md:mb-0">
              © {new Date().getFullYear()} Dice & Dragons. Tous droits réservés.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-500 hover:text-[#FFD700] text-sm transition-colors duration-300">Mentions légales</a>
              <a href="#" className="text-gray-500 hover:text-[#FFD700] text-sm transition-colors duration-300">Politique de confidentialité</a>
              <a href="#" className="text-gray-500 hover:text-[#FFD700] text-sm transition-colors duration-300">CGV</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
