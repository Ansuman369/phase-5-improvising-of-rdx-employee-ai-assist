import React from 'react';
import { useStore } from '../../../store/useStore';
import { AppPhase, DepartmentId } from '../../../types';
import HtmlPanel from '../HtmlPanel';
import { motion } from 'framer-motion';

const AgentViewUI: React.FC = () => {
  const setPhase = useStore((state) => state.setPhase);
  const selectedDept = useStore((state) => state.selectedDepartment);

  // Map Department ID to Person Name
  const getSectorHead = (id: string | null) => {
    switch (id) {
      case DepartmentId.ACCOUNTS: return 'PRATHIBA';
      case DepartmentId.DESIGN: return 'NEBIN';
      case DepartmentId.PROJECTS: return 'ANIL';
      default: return 'UNKNOWN';
    }
  };

  const getDepartmentName = (id: string | null) => {
    switch (id) {
      case DepartmentId.ACCOUNTS: return 'Accounts Division';
      case DepartmentId.DESIGN: return 'Design Division';
      case DepartmentId.PROJECTS: return 'Projects Division';
      default: return 'General Sector';
    }
  };

  // Determine System Name based on Department
  const getSystemName = (id: string | null) => {
    switch (id) {
      case DepartmentId.DESIGN:
        return 'JEEVAN';
      case DepartmentId.PROJECTS:
        return 'AALAM';
      default:
        return 'PARAS';
    }
  };

  // Mock data based on selection
  const getStats = () => {
    switch (selectedDept) {
      case DepartmentId.ACCOUNTS: return { completed: '94%', pending: '3 Invoices', alert: 'Tax Prep' };
      case DepartmentId.DESIGN: return { completed: '88%', pending: '12 Assets', alert: 'Review Pending' };
      case DepartmentId.PROJECTS: return { completed: '72%', pending: 'Sprint Planning', alert: 'Deadline' };
      default: return { completed: '--', pending: '--', alert: '--' };
    }
  };

  const stats = getStats();
  const sectorHead = getSectorHead(selectedDept);
  const departmentName = getDepartmentName(selectedDept);
  const systemName = getSystemName(selectedDept);

  return (
    // Moved deeper to Z = -10
    <HtmlPanel position={[0, 1.5, -10]} distanceFactor={3}>
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        // Added rounded-[30px] and overflow-hidden
        className="w-[800px] bg-black border-2 border-neon-DEFAULT shadow-[0_0_50px_rgba(0,240,255,0.15)] overflow-hidden relative rounded-[30px]"
      >
        {/* Decorative HUD Elements */}
        <div className="absolute top-0 right-0 p-4">
            <div className="flex gap-1">
                <div className="w-1 h-1 bg-neon-DEFAULT"></div>
                <div className="w-1 h-1 bg-neon-DEFAULT/50"></div>
                <div className="w-1 h-1 bg-neon-DEFAULT/20"></div>
            </div>
        </div>

        {/* Header Section */}
        <div className="bg-dark-800 p-6 border-b border-gray-800 flex justify-between items-end">
            <div>
                <div className="flex items-center gap-3 mb-1">
                    <h1 className="text-5xl font-bold text-white tracking-tight">{systemName}</h1>
                    <span className="px-2 py-1 bg-neon-DEFAULT text-black text-xs font-bold uppercase rounded-sm">
                        v2.4 Live
                    </span>
                </div>
                <div className="text-gray-400 text-sm tracking-widest uppercase">
                    Departmental Control Interface
                </div>
            </div>
            <div className="text-right">
                <div className="text-neon-500 text-xs uppercase tracking-widest mb-1">{departmentName}</div>
                <div className="text-3xl text-white font-bold uppercase">{sectorHead}</div>
                <div className="text-gray-500 text-xs mt-1">Sector Lead</div>
            </div>
        </div>

        {/* Main Content Grid */}
        <div className="p-8 grid grid-cols-12 gap-8">
            
            {/* Left Column: Stats */}
            <div className="col-span-8 grid grid-cols-2 gap-4">
                <div className="bg-dark-900 border border-gray-700 p-4 hover:border-neon-DEFAULT transition-colors group rounded-xl">
                    <div className="text-gray-500 text-xs uppercase tracking-wider mb-2 group-hover:text-neon-DEFAULT transition-colors">Efficiency Rate</div>
                    <div className="text-4xl text-white font-light">{stats.completed}</div>
                    <div className="w-full h-1 bg-gray-800 mt-4 rounded-full overflow-hidden">
                        <div className="h-full bg-neon-DEFAULT w-[94%]"></div>
                    </div>
                </div>

                <div className="bg-dark-900 border border-gray-700 p-4 hover:border-neon-DEFAULT transition-colors group rounded-xl">
                    <div className="text-gray-500 text-xs uppercase tracking-wider mb-2 group-hover:text-neon-DEFAULT transition-colors">Pending Items</div>
                    <div className="text-4xl text-white font-light">{stats.pending}</div>
                    <div className="text-xs text-gray-500 mt-4">Require immediate attention</div>
                </div>

                <div className="col-span-2 bg-dark-900 border border-gray-700 p-4 flex items-center justify-between hover:border-red-500 transition-colors group rounded-xl">
                    <div>
                        <div className="text-gray-500 text-xs uppercase tracking-wider mb-1 group-hover:text-red-400">System Alert</div>
                        <div className="text-xl text-white font-mono">{stats.alert}</div>
                    </div>
                    <div className="h-2 w-2 bg-red-500 rounded-full animate-pulse"></div>
                </div>
            </div>

            {/* Right Column: AI Log */}
            <div className="col-span-4 bg-dark-900 border border-gray-800 p-4 font-mono text-xs text-neon-DEFAULT/80 leading-relaxed overflow-hidden relative rounded-xl">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-neon-DEFAULT/20 to-transparent"></div>
                <p className="mb-2">&gt; Connecting to {sectorHead}'s terminal...</p>
                <p className="mb-2 text-white">&gt; Authorization verified.</p>
                <p className="mb-2">&gt; Syncing {departmentName} data...</p>
                <p className="mb-2">&gt; Optimizing workflow vectors.</p>
                <p className="mb-2">&gt; 3 Anomalies detected in last sprint.</p>
                <p className="mb-2 animate-pulse">&gt; Awaiting operator input...</p>
            </div>
        </div>

        {/* Footer Action */}
        <div className="p-6 pt-0">
            <button 
              onClick={() => setPhase(AppPhase.PLANNING)}
              className="w-full py-5 bg-[#00f0ff] hover:bg-neon-400 text-black text-lg font-bold uppercase tracking-[0.2em] transition-all hover:shadow-[0_0_30px_rgba(0,240,255,0.6)] flex items-center justify-center gap-4 rounded-xl"
            >
              <span>Initialize Planning Sequence</span>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
        </div>
      </motion.div>
    </HtmlPanel>
  );
};

export default AgentViewUI;