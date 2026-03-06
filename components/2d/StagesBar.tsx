import React from 'react';
import { useStore } from '../../store/useStore';
import { AppPhase } from '../../types';

const STAGES = [
  { id: AppPhase.LANDING, label: 'ACCESS', number: '01' },
  { id: AppPhase.RECEPTION, label: 'SYSTEM', number: '02' },
  { id: AppPhase.DEPARTMENTS, label: 'SECTORS', number: '03' },
  { id: AppPhase.AGENT_VIEW, label: 'INTEL', number: '04' },
  { id: AppPhase.PLANNING, label: 'PLANNING', number: '05' }
];

const StagesBar: React.FC = () => {
  const currentPhase = useStore((state) => state.phase);
  const setPhase = useStore((state) => state.setPhase);
  const setFocusedView = useStore((state) => state.setFocusedView);

  // Helper to get index
  const currentIndex = STAGES.findIndex(s => s.id === currentPhase);

  const handleNavigation = (targetPhase: AppPhase, index: number) => {
    // Only allow navigating backwards or to current
    if (index <= currentIndex) {
      setFocusedView(null); // Always clear focused views (like sheets) when navigating
      setPhase(targetPhase);
    }
  };

  return (
    <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-50 flex flex-col items-center pointer-events-auto">
      
      {/* HUD Container */}
      <div className="flex items-center bg-black/40 backdrop-blur-md border border-gray-800/50 rounded-full px-8 py-4 shadow-[0_0_20px_rgba(0,0,0,0.5)]">
        
        {STAGES.map((stage, idx) => {
          const isActive = idx === currentIndex;
          const isCompleted = idx < currentIndex;
          const isFuture = idx > currentIndex;

          return (
            <div key={stage.id} className="flex items-center relative group">
              
              {/* Connector Line (except for first item) */}
              {idx > 0 && (
                <div 
                  className={`w-12 h-[2px] mx-2 transition-colors duration-500
                    ${isCompleted ? 'bg-neon-DEFAULT/50' : isActive ? 'bg-gradient-to-r from-neon-DEFAULT/50 to-white' : 'bg-gray-800'}
                  `}
                />
              )}

              {/* Node Button */}
              <button
                onClick={() => handleNavigation(stage.id, idx)}
                disabled={isFuture}
                className={`
                  relative flex items-center justify-center w-8 h-8 rounded-full border-2 transition-all duration-300
                  ${isActive 
                    ? 'border-neon-DEFAULT bg-neon-DEFAULT/20 shadow-[0_0_15px_#00f0ff] scale-110' 
                    : isCompleted 
                      ? 'border-neon-DEFAULT/50 text-neon-DEFAULT hover:bg-neon-DEFAULT hover:text-black cursor-pointer' 
                      : 'border-gray-800 bg-black text-gray-700 cursor-not-allowed'}
                `}
              >
                <span className={`text-[10px] font-bold ${isActive ? 'text-white' : ''}`}>
                  {isCompleted ? '✓' : stage.number}
                </span>

                {/* Hover Label (Always visible for Active) */}
                <div className={`
                  absolute -bottom-8 left-1/2 transform -translate-x-1/2 whitespace-nowrap
                  text-[10px] tracking-[0.2em] uppercase font-mono transition-all duration-300
                  ${isActive ? 'text-neon-DEFAULT opacity-100' : 'text-gray-500 opacity-0 group-hover:opacity-100'}
                `}>
                  {stage.label}
                </div>
              </button>
            </div>
          );
        })}
      </div>

      {/* Decorative HUD Lines */}
      <div className="w-[120%] h-[1px] bg-gradient-to-r from-transparent via-gray-700 to-transparent mt-4 opacity-30" />
      
    </div>
  );
};

export default StagesBar;