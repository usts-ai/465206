import React from 'react';
import { motion } from 'framer-motion';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

interface ProjectInsightsProps {
  data: Array<{
    categorie: string;
    valeur: number;
  }>;
}

const ProjectInsights: React.FC<ProjectInsightsProps> = ({ data }) => {
  const COLORS = ['#007BFF', '#7B1FA2', '#40E0D0', '#FF6600'];
  const totalProjects = data.reduce((acc, curr) => acc + curr.valeur, 0);
  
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

  return (
    <motion.div 
      className="bg-white p-5 rounded-xl shadow-md h-full border border-gray-100"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.6 }}
    >
      <div>
        <h3 className="text-lg font-bold text-gray-800">Distribution des Projets</h3>
        <p className="text-sm text-gray-500">Répartition par type d'analyse</p>
      </div>
      
      <div className="mt-4 flex flex-col md:flex-row items-center">
        <div className="w-full md:w-1/2 h-52">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={0}
                outerRadius={80}
                fill="#8884d8"
                paddingAngle={1}
                dataKey="valeur"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip 
                formatter={(value) => [`${value} projets`, '']}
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
              key={item.categorie}
              className="flex items-center space-x-3"
              variants={item}
            >
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }}></div>
              <div className="flex-1">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">{item.categorie}</span>
                  <span className="text-sm font-semibold">{item.valeur} ({Math.round((item.valeur / totalProjects) * 100)}%)</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-1.5 mt-1">
                  <motion.div 
                    className="h-1.5 rounded-full" 
                    style={{ backgroundColor: COLORS[index % COLORS.length] }}
                    initial={{ width: 0 }}
                    animate={{ width: `${(item.valeur / totalProjects) * 100}%` }}
                    transition={{ duration: 1, delay: 0.5 + (index * 0.1) }}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
      
      <motion.div 
        className="mt-5 pt-4 border-t border-gray-100"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center">
            <p className="text-gray-500 text-xs">Total des projets</p>
            <p className="text-xl font-bold text-blue-600">{totalProjects}</p>
          </div>
          <div className="text-center">
            <p className="text-gray-500 text-xs">Progression globale</p>
            <p className="text-xl font-bold text-purple-600">73%</p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ProjectInsights;
