import React from 'react';
import { motion } from 'framer-motion';
import { FiPlus } from 'react-icons/fi';

interface TeamMember {
  id: number;
  nom: string;
  poste: string;
  avatar: string;
  actif: boolean;
}

interface TeamMembersProps {
  members: TeamMember[];
}

const TeamMembers: React.FC<TeamMembersProps> = ({ members }) => {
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

  const activeMembers = members.filter(member => member.actif);

  return (
    <motion.div 
      className="bg-white p-5 rounded-xl shadow-md h-full border border-gray-100"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.7 }}
    >
      <div className="flex justify-between items-center mb-6">
        <div>
          <h3 className="text-lg font-bold text-gray-800">Équipe</h3>
          <p className="text-sm text-gray-500">{activeMembers.length} membres actifs sur {members.length}</p>
        </div>
        <motion.button 
          className="p-2 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 transition-colors"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <FiPlus className="w-4 h-4" />
        </motion.button>
      </div>

      <motion.div 
        className="space-y-4"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {members.map((member) => (
          <motion.div 
            key={member.id}
            className="flex items-center p-3 rounded-lg hover:bg-gray-50 transition-colors"
            variants={item}
          >
            <div className="relative mr-4">
              <img 
                src={member.avatar} 
                alt={member.nom} 
                className="w-10 h-10 rounded-full object-cover"
              />
              {member.actif && (
                <div className="absolute bottom-0 right-0 h-3 w-3 bg-green-500 rounded-full border-2 border-white"></div>
              )}
            </div>
            
            <div className="flex-1">
              <p className="font-medium">{member.nom}</p>
              <p className="text-sm text-gray-500">{member.poste}</p>
            </div>
            
            <motion.button 
              className="p-2 text-gray-400 hover:text-blue-600 rounded-lg hover:bg-blue-50 transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 12h.01M12 12h.01M19 12h.01M6 12a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0z"></path>
              </svg>
            </motion.button>
          </motion.div>
        ))}
      </motion.div>
      
      <motion.div 
        className="mt-5 pt-4 border-t border-gray-100 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
      >
        <motion.button 
          className="px-4 py-2 text-gray-500 hover:text-blue-600 text-sm font-medium flex items-center mx-auto"
          whileHover={{ scale: 1.03, color: '#007BFF' }}
        >
          <span>Voir tous les membres</span>
          <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
          </svg>
        </motion.button>
      </motion.div>
    </motion.div>
  );
};

export default TeamMembers;
