import React from 'react';
import { motion } from 'framer-motion';

interface StatCardProps {
  title: string;
  value: string;
  change?: { value: string; positive: boolean };
  icon: React.ReactNode;
  color: string;
  delay?: number;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, change, icon, color, delay = 0 }) => {
  return (
    <motion.div
      className="bg-white rounded-xl shadow-md p-5 border border-gray-100"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -5, boxShadow: '0 10px 20px rgba(0,0,0,0.1)', transition: { duration: 0.2 } }}
    >
      <div className="flex justify-between items-start">
        <div>
          <p className="text-sm font-medium text-gray-500">{title}</p>
          <h3 className="text-2xl font-bold mt-2">{value}</h3>
          {change && (
            <div className="flex items-center mt-1">
              <span className={`text-xs font-medium ${change.positive ? 'text-green-600' : 'text-red-600'}`}>
                {change.positive ? '↑' : '↓'} {change.value}
              </span>
              <span className="text-xs text-gray-500 ml-1">vs mois précédent</span>
            </div>
          )}
        </div>
        <div className={`p-3 rounded-lg ${color}`}>
          {icon}
        </div>
      </div>
    </motion.div>
  );
};

export default StatCard;
