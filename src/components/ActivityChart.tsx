import React from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend 
} from 'recharts';
import { motion } from 'framer-motion';

interface ActivityChartProps {
  data: Array<{
    date: string;
    utilisateurs: number;
    interactions: number;
    predictions: number;
  }>;
}

const ActivityChart: React.FC<ActivityChartProps> = ({ data }) => {
  return (
    <motion.div 
      className="bg-white p-5 rounded-xl shadow-md border border-gray-100"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
    >
      <div className="flex justify-between items-center mb-6">
        <div>
          <h3 className="text-lg font-bold text-gray-800">Activité de la Plateforme</h3>
          <p className="text-sm text-gray-500">Tendances des 7 derniers mois</p>
        </div>
        <div className="flex space-x-2">
          <motion.button 
            className="px-3 py-1 text-xs rounded-full bg-blue-600 text-white hover:bg-blue-700 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Mensuel
          </motion.button>
          <motion.button 
            className="px-3 py-1 text-xs rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Trimestriel
          </motion.button>
          <motion.button 
            className="px-3 py-1 text-xs rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Annuel
          </motion.button>
        </div>
      </div>
      
      <div className="w-full h-80">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
          >
            <defs>
              <linearGradient id="colorUtilisateurs" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#007BFF" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#007BFF" stopOpacity={0.1}/>
              </linearGradient>
              <linearGradient id="colorInteractions" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#7B1FA2" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#7B1FA2" stopOpacity={0.1}/>
              </linearGradient>
              <linearGradient id="colorPredictions" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#40E0D0" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#40E0D0" stopOpacity={0.1}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="date" tickLine={false} axisLine={false} />
            <YAxis tickLine={false} axisLine={false} />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'rgba(255, 255, 255, 0.9)', 
                borderRadius: '8px',
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                border: '1px solid #f0f0f0'
              }}
              itemStyle={{ padding: '4px 0' }}
              labelStyle={{ fontWeight: 'bold', marginBottom: '4px' }}
            />
            <Legend 
              verticalAlign="top" 
              height={36} 
              iconType="circle"
              wrapperStyle={{ paddingTop: '10px' }}
            />
            <Area 
              type="monotone" 
              dataKey="utilisateurs" 
              name="Utilisateurs"
              stroke="#007BFF" 
              fillOpacity={1} 
              fill="url(#colorUtilisateurs)" 
              strokeWidth={2}
              activeDot={{ r: 6 }}
            />
            <Area 
              type="monotone" 
              dataKey="interactions" 
              name="Interactions"
              stroke="#7B1FA2" 
              fillOpacity={1} 
              fill="url(#colorInteractions)" 
              strokeWidth={2}
              activeDot={{ r: 6 }}
            />
            <Area 
              type="monotone" 
              dataKey="predictions" 
              name="Prédictions"
              stroke="#40E0D0" 
              fillOpacity={1} 
              fill="url(#colorPredictions)" 
              strokeWidth={2}
              activeDot={{ r: 6 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
};

export default ActivityChart;
