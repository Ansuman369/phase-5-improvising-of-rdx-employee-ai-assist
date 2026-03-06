import React from 'react';
import { useStore } from '../../../store/useStore';
import { AppPhase } from '../../../types';
import HtmlPanel from '../HtmlPanel';
import { motion } from 'framer-motion';

const ReceptionUI: React.FC = () => {
  const setPhase = useStore((state) => state.setPhase);
  const userName = useStore((state) => state.userName);

  return (
    <HtmlPanel position={[0, 1.5, 0]}>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        // Changed rounded-sm to rounded-[30px]
        className="w-[500px] bg-black/80 backdrop-blur-md border border-neon-DEFAULT/50 p-8 rounded-[30px] shadow-[0_0_30px_rgba(0,240,255,0.1)] text-center overflow-hidden"
      >
        <div className="mb-4">
          <div className="inline-block w-2 h-2 rounded-full bg-neon-DEFAULT animate-pulse mr-2"></div>
          <span className="text-xs text-gray-400 tracking-widest uppercase">System Ready</span>
        </div>
        
        <h2 className="text-3xl font-bold mb-2">Welcome back, {userName}</h2>
        <p className="text-gray-400 mb-8 text-sm">The facility is online. Departments are awaiting instructions.</p>
        
        <button 
          onClick={() => setPhase(AppPhase.DEPARTMENTS)}
          className="group relative px-8 py-3 bg-transparent border border-neon-DEFAULT text-neon-DEFAULT hover:bg-neon-DEFAULT hover:text-black transition-all duration-300 font-bold uppercase tracking-wider text-sm rounded-full"
        >
          Let's start the day
          <span className="absolute bottom-0 right-0 w-2 h-2 bg-neon-DEFAULT group-hover:bg-black transition-colors rounded-full"></span>
        </button>
      </motion.div>
    </HtmlPanel>
  );
};

export default ReceptionUI;