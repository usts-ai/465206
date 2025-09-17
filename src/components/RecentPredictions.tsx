import React from 'react';
import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';

interface Prediction {
  id: number;
  client: string;
  projet: string;
  confiance: number;
  date: string;
}

interface RecentPredictionsProps {
  predictions: Prediction[];
}

const RecentPredictions: React.FC<RecentPredictionsProps> = ({ predictions }) => {
  // Animation variants
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };
  
  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  const getConfidenceColor = (score: number) => {
    if (score >= 95) return 'bg-green-500';
    if (score >= 90) return 'bg-blue-500';
    if (score >= 80) return 'bg-yellow-500';
    return 'bg-orange-500';
  };

  return (
    <motion.div 
      className="bg-white p-5 rounded-xl shadow-md h-full border border-gray-100"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.5 }}
    >
      <div className="flex justify-between items-center mb-6">
        <div>
          <h3 className="text-lg font-bold text-gray-800">Prédictions Récentes</h3>
          <p className="text-sm text-gray-500">Les dernières analyses de notre IA</p>
        </div>
        <motion.button 
          className="text-blue-600 font-medium text-sm flex items-center"
          whileHover={{ x: 5 }}
        >
          <span>Tout voir</span>
          <FiArrowRight className="ml-1" />
        </motion.button>
      </div>

      <motion.div 
        className="space-y-4"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {predictions.map((prediction) => (
          <motion.div 
            key={prediction.id}
            className="flex items-center p-3 rounded-lg hover:bg-gray-50 transition-colors"
            variants={item}
            whileHover={{ x: 5 }}
          >
            <div className="flex-1">
              <p className="font-medium">{prediction.client}</p>
              <p className="text-sm text-gray-500">{prediction.projet}</p>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <div className="flex items-center">
                  <div className={`h-2 w-2 rounded-full ${getConfidenceColor(prediction.confiance)} mr-2`}></div>
                  <span className="font-semibold">{prediction.confiance}%</span>
                </div>
                <p className="text-xs text-gray-500">{prediction.date}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
      
      <motion.div 
        className="mt-5 pt-4 border-t border-gray-100 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <motion.button 
          className="px-4 py-2 bg-blue-50 text-blue-600 rounded-lg text-sm font-medium hover:bg-blue-100 transition-colors"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
        >
          Générer une nouvelle prédiction
        </motion.button>
      </motion.div>
    </motion.div>
  );
};

export default RecentPredictions;
