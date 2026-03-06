import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useStore } from './store/useStore';
import { AppPhase } from './types';
import LandingOverlay from './components/2d/LandingOverlay';
import StagesBar from './components/2d/StagesBar';
import SceneContainer from './components/3d/SceneContainer';

const App: React.FC = () => {
  const phase = useStore((state) => state.phase);
  const reset = useStore((state) => state.reset);

  return (
    <div className="relative w-full h-screen bg-dark-900 text-white font-mono overflow-hidden">
      {/* 3D Scene Background - Always mounted but hidden during initial load if needed, 
          though here we keep it active to transition into it. */}
      <div className="absolute inset-0 z-0">
         <SceneContainer />
      </div>

      {/* Exit / Logout Button - Persist across 3D phases */}
      <AnimatePresence>
        {phase !== AppPhase.LANDING && (
          <motion.button
            key="exit-button"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            onClick={reset}
            className="absolute top-8 right-8 z-50 flex items-center gap-3 px-5 py-2 bg-dark-800/80 border border-gray-700 text-gray-400 hover:text-neon-DEFAULT hover:border-neon-DEFAULT hover:bg-dark-900 backdrop-blur-md transition-all duration-300 group font-mono text-xs uppercase tracking-widest cursor-pointer"
          >
            <span>Terminate Session</span>
            <div className="w-2 h-2 rounded-full bg-gray-600 group-hover:bg-neon-DEFAULT group-hover:shadow-[0_0_10px_#00f0ff] transition-all" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* STAGES BAR - Navigation HUD */}
      <AnimatePresence>
        {phase !== AppPhase.LANDING && (
          <motion.div
            key="stages-bar"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="absolute inset-x-0 bottom-0 z-50 pointer-events-none"
          >
             <StagesBar />
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2D Overlay Manager */}
      <AnimatePresence mode="wait">
        {phase === AppPhase.LANDING && (
          <motion.div
            key="landing"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            className="absolute inset-0 z-50 pointer-events-auto"
          >
            <LandingOverlay />
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Global Vignette for cinematic feel */}
      <div className="absolute inset-0 z-40 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.6)_100%)]" />
    </div>
  );
};

export default App;