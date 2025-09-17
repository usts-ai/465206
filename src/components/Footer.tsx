import React from 'react';
import { motion } from 'framer-motion';
import { FiTwitter, FiLinkedin, FiGithub, FiFacebook } from 'react-icons/fi';

const Footer: React.FC = () => {
  // Animation variants pour les liens sociaux
  const socialContainer = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  };
  
  const socialItem = {
    hidden: { opacity: 0, scale: 0.8 },
    show: { opacity: 1, scale: 1 }
  };

  return (
    <motion.footer
      className="bg-white py-8 mt-10 border-t border-gray-100"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="text-3xl font-bold mb-3 bg-gradient-to-r from-blue-600 to-purple-600 text-transparent bg-clip-text">
                NeuroSync
              </div>
              <p className="text-gray-500 text-sm mb-4">
                Intelligence artificielle de pointe pour l'optimisation et l'analyse prédictive.
              </p>
              
              <motion.div
                className="flex space-x-3"
                variants={socialContainer}
                initial="hidden"
                animate="show"
              >
                <motion.a 
                  href="#" 
                  className="p-2 rounded-full bg-gray-100 text-gray-600 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                  variants={socialItem}
                  whileHover={{ y: -3, transition: { duration: 0.2 } }}
                >
                  <FiTwitter className="w-4 h-4" />
                </motion.a>
                <motion.a 
                  href="#" 
                  className="p-2 rounded-full bg-gray-100 text-gray-600 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                  variants={socialItem}
                  whileHover={{ y: -3, transition: { duration: 0.2 } }}
                >
                  <FiLinkedin className="w-4 h-4" />
                </motion.a>
                <motion.a 
                  href="#" 
                  className="p-2 rounded-full bg-gray-100 text-gray-600 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                  variants={socialItem}
                  whileHover={{ y: -3, transition: { duration: 0.2 } }}
                >
                  <FiGithub className="w-4 h-4" />
                </motion.a>
                <motion.a 
                  href="#" 
                  className="p-2 rounded-full bg-gray-100 text-gray-600 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                  variants={socialItem}
                  whileHover={{ y: -3, transition: { duration: 0.2 } }}
                >
                  <FiFacebook className="w-4 h-4" />
                </motion.a>
              </motion.div>
            </motion.div>
          </div>
          
          <div>
            <h4 className="font-semibold text-gray-800 mb-4">Produit</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-500 hover:text-blue-600 text-sm">Fonctionnalités</a></li>
              <li><a href="#" className="text-gray-500 hover:text-blue-600 text-sm">Tarification</a></li>
              <li><a href="#" className="text-gray-500 hover:text-blue-600 text-sm">Mises à jour</a></li>
              <li><a href="#" className="text-gray-500 hover:text-blue-600 text-sm">Feuille de route</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-gray-800 mb-4">Ressources</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-500 hover:text-blue-600 text-sm">Documentation</a></li>
              <li><a href="#" className="text-gray-500 hover:text-blue-600 text-sm">Tutoriels</a></li>
              <li><a href="#" className="text-gray-500 hover:text-blue-600 text-sm">API</a></li>
              <li><a href="#" className="text-gray-500 hover:text-blue-600 text-sm">Blog</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-gray-800 mb-4">Entreprise</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-500 hover:text-blue-600 text-sm">À propos</a></li>
              <li><a href="#" className="text-gray-500 hover:text-blue-600 text-sm">Carrières</a></li>
              <li><a href="#" className="text-gray-500 hover:text-blue-600 text-sm">Presse</a></li>
              <li><a href="#" className="text-gray-500 hover:text-blue-600 text-sm">Contact</a></li>
            </ul>
          </div>
        </div>
        
        <motion.div 
          className="mt-10 pt-6 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <p className="text-sm text-gray-500 mb-4 md:mb-0">
            © {new Date().getFullYear()} NeuroSync AI. Tous droits réservés.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <a href="#" className="text-gray-500 hover:text-blue-600">Confidentialité</a>
            <a href="#" className="text-gray-500 hover:text-blue-600">Conditions d'utilisation</a>
            <a href="#" className="text-gray-500 hover:text-blue-600">Mentions légales</a>
          </div>
        </motion.div>
      </div>
    </motion.footer>
  );
};

export default Footer;
