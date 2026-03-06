import React from 'react';
import { useStore } from '../../../store/useStore';
import { AppPhase, DepartmentId } from '../../../types';
import HtmlPanel from '../HtmlPanel';
import { motion } from 'framer-motion';

const DepartmentCard: React.FC<{
  title: string;
  subtitle: string;
  id: DepartmentId;
  onSelect: (id: DepartmentId) => void;
  delay: number;
}> = ({ title, subtitle, id, onSelect, delay }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.5 }}
      // Added rounded-[30px]
      className="bg-dark-800/90 border border-gray-700 hover:border-neon-DEFAULT p-6 w-64 flex flex-col items-center gap-4 transition-colors group cursor-pointer rounded-[30px]"
      onClick={() => onSelect(id)}
    >
      <div className="w-full flex justify-between items-center border-b border-gray-700 pb-2 mb-2">
        <span className="text-xs text-gray-500">SECTOR_0{delay * 10}</span>
        <div className="w-2 h-2 bg-gray-700 group-hover:bg-neon-DEFAULT rounded-full transition-colors" />
      </div>
      <div className="text-center">
        <h3 className="text-xl font-bold text-white group-hover:text-neon-DEFAULT transition-colors uppercase">{title}</h3>
        <p className="text-[10px] text-gray-400 uppercase tracking-widest mt-1 group-hover:text-white transition-colors">{subtitle}</p>
      </div>
      <button className="text-xs uppercase tracking-widest text-gray-400 group-hover:text-white border border-transparent group-hover:border-neon-DEFAULT px-4 py-1 transition-all mt-2 rounded-full">
        Access
      </button>
    </motion.div>
  );
};

const DepartmentSelectUI: React.FC = () => {
  const setPhase = useStore((state) => state.setPhase);
  const selectDepartment = useStore((state) => state.selectDepartment);

  const handleSelect = (id: DepartmentId) => {
    selectDepartment(id);
    setPhase(AppPhase.AGENT_VIEW);
  };

  return (
    // Moving UI deeper to Z = -5
    <group position={[0, 1.5, -5]}>
      {/* Left Panel */}
      <HtmlPanel position={[-3.5, 0, 0]} distanceFactor={6}>
        <DepartmentCard 
          title="ACCOUNTS" 
          subtitle="Finance & Operations"
          id={DepartmentId.ACCOUNTS} 
          onSelect={handleSelect} 
          delay={0.1} 
        />
      </HtmlPanel>

      {/* Center Panel */}
      <HtmlPanel position={[0, 0, 0]} distanceFactor={6}>
        <DepartmentCard 
          title="DESIGN" 
          subtitle="Creative Direction"
          id={DepartmentId.DESIGN} 
          onSelect={handleSelect} 
          delay={0.2} 
        />
      </HtmlPanel>

      {/* Right Panel */}
      <HtmlPanel position={[3.5, 0, 0]} distanceFactor={6}>
        <DepartmentCard 
          title="PROJECTS" 
          subtitle="Development & QA"
          id={DepartmentId.PROJECTS} 
          onSelect={handleSelect} 
          delay={0.3} 
        />
      </HtmlPanel>
    </group>
  );
};

export default DepartmentSelectUI;