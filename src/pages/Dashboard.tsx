import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiUsers, FiBrain, FiTrendingUp, FiAlertCircle } from 'react-icons/fi';

import StatCard from '../components/StatCard';
import ActivityChart from '../components/ActivityChart';
import PerformanceGauge from '../components/PerformanceGauge';
import RecentPredictions from '../components/RecentPredictions';
import ProjectInsights from '../components/ProjectInsights';
import TeamMembers from '../components/TeamMembers';

import { 
  userActivity, 
  aiPerformance, 
  recentPredictions, 
  projectInsights,
  userProfiles
} from '../data/mockData';

const Dashboard: React.FC = () => {
  // Animation pour l'effet d'apparition progressive des sections
  useEffect(() => {
    // Applique un effet de parallax subtil au scroll
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const parallaxElements = document.querySelectorAll('.parallax-element');
      
      parallaxElements.forEach((element, index) => {
        const htmlElement = element as HTMLElement;
        const speed = 0.05 * (index + 1);
        htmlElement.style.transform = `translateY(${scrollPosition * speed}px)`;
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 pb-10">
      {/* Hero Section avec animation d'onde */}
      <motion.div 
        className="relative bg-gradient-to-r from-blue-600 to-purple-600 pt-32 pb-24 overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <motion.div 
          className="absolute inset-0 z-0 opacity-20"
          initial={{ backgroundPosition: "0% 0%" }}
          animate={{ 
            backgroundPosition: ["0% 0%", "100% 100%"],
          }}
          transition={{ 
            repeat: Infinity, 
            duration: 20, 
            repeatType: "reverse" 
          }}
          style={{
            backgroundImage: "url('https://images.pexels.com/photos/373543/pexels-photo-373543.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2')",
            backgroundSize: "cover",
          }}
        />
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div 
            className="text-center text-white max-w-3xl mx-auto"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            <h1 className="text-3xl md:text-4xl font-bold mb-6">
              Bienvenue sur votre tableau de bord NeuroSync IA
            </h1>
            <p className="text-lg opacity-90 mb-8">
              Explorez les insights intelligents et les prédictions avancées générées par notre algorithme d'apprentissage.
            </p>
            
            <div className="flex flex-wrap justify-center gap-4">
              <motion.button
                className="px-6 py-3 bg-white text-blue-600 rounded-lg font-medium hover:bg-blue-50 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Lancer une analyse
              </motion.button>
              <motion.button
                className="px-6 py-3 bg-transparent text-white rounded-lg font-medium border border-white hover:bg-white/10 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Explorer les modèles
              </motion.button>
            </div>
          </motion.div>
          
          {/* Vague animée en bas de la section hero */}
          <div className="absolute bottom-0 left-0 right-0">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 100" className="fill-gray-50">
              <path fillOpacity="1" d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,53.3C1120,53,1280,75,1360,85.3L1440,96L1440,100L1360,100C1280,100,1120,100,960,100C800,100,640,100,480,100C320,100,160,100,80,100L0,100Z"></path>
            </svg>
          </div>
        </div>
      </motion.div>

      {/* Contenu principal */}
      <div className="container mx-auto px-4 -mt-10 relative z-10">
        {/* Section des cartes statistiques */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          <StatCard 
            title="Utilisateurs Actifs" 
            value="1,234" 
            change={{ value: "12%", positive: true }}
            icon={<FiUsers className="w-5 h-5 text-blue-500" />}
            color="bg-blue-50"
            delay={0.1}
          />
          
          <StatCard 
            title="Modèles d'IA" 
            value="16" 
            change={{ value: "3", positive: true }}
            icon={<FiBrain className="w-5 h-5 text-purple-500" />}
            color="bg-purple-50"
            delay={0.2}
          />
          
          <StatCard 
            title="Précision Moyenne" 
            value="94.7%" 
            change={{ value: "1.2%", positive: true }}
            icon={<FiTrendingUp className="w-5 h-5 text-teal-500" />}
            color="bg-teal-50"
            delay={0.3}
          />
          
          <StatCard 
            title="Alertes Système" 
            value="2" 
            change={{ value: "5", positive: false }}
            icon={<FiAlertCircle className="w-5 h-5 text-orange-500" />}
            color="bg-orange-50"
            delay={0.4}
          />
        </div>
        
        {/* Section des graphiques d'activité */}
        <div className="mb-8">
          <ActivityChart data={userActivity} />
        </div>
        
        {/* Section des widgets informatifs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <PerformanceGauge data={aiPerformance} />
          <RecentPredictions predictions={recentPredictions} />
        </div>
        
        {/* Section des insights et de l'équipe */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <ProjectInsights data={projectInsights} />
          <TeamMembers members={userProfiles} />
        </div>
        
        {/* Section de la bannière d'appel à l'action */}
        <motion.div 
          className="mt-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-8 text-white text-center parallax-element"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <h2 className="text-2xl font-bold mb-4">Prêt à découvrir le potentiel de l'IA ?</h2>
          <p className="max-w-xl mx-auto mb-6 opacity-90">
            Explorez les fonctionnalités avancées et découvrez comment notre algorithme d'IA peut transformer votre approche analytique.
          </p>
          <motion.button
            className="px-6 py-3 bg-white text-blue-600 rounded-lg font-medium hover:bg-blue-50 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Démarrer un nouveau projet
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
