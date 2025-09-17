import React from 'react';
import { motion } from 'framer-motion';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

interface PerformanceGaugeProps {
  data: Array<{
    name: string;
    value: number;
  }>;
}

const PerformanceGauge: React.FC<PerformanceGaugeProps> = ({ data }) => {
  const COLORS = ['#007BFF', '#7B1FA2', '#40E0D0', '#FF6600'];
  
  // Animation variants pour la liste des métriques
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

  return (
    <motion.div 
      className="bg-white p-5 rounded-xl shadow-md h-full border border-gray-100"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
    >
      <div>
        <h3 className="text-lg font-bold text-gray-800">Performance de l'IA</h3>
        <p className="text-sm text-gray-500">Métriques clés actuelles</p>
      </div>
      
      <div className="mt-4 flex flex-col md:flex-row items-center">
        <div className="w-full md:w-1/2 h-52">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={2}
                dataKey="value"
                startAngle={90}
                endAngle={-270}
                strokeWidth={0}
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip 
                formatter={(value) => [`${value}%`, '']}
                contentStyle={{ 
                  backgroundColor: 'rgba(255, 255, 255, 0.9)', 
                  borderRadius: '8px',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                  border: '1px solid #f0f0f0'
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
        
        <motion.div 
          className="w-full md:w-1/2 mt-4 md:mt-0 space-y-3"
          variants={container}
          initial="hidden"
          animate="show"
        >
          {data.map((item, index) => (
            <motion.div
              key={item.name}
              className="flex items-center space-x-3"
              variants={item}
            >
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }}></div>
              <div className="flex-1">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">{item.name}</span>
                  <span className="text-sm font-semibold">{item.value}%</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-1.5 mt-1">
                  <motion.div 
                    className="h-1.5 rounded-full" 
                    style={{ backgroundColor: COLORS[index % COLORS.length] }}
                    initial={{ width: 0 }}
                    animate={{ width: `${item.value}%` }}
                    transition={{ duration: 1, delay: 0.5 + (index * 0.1) }}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
};

export default PerformanceGauge;
