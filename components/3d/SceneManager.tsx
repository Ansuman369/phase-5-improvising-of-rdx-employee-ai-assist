import React from 'react';
import { useStore } from '../../store/useStore';
import { AppPhase } from '../../types';
import ReceptionUI from './ui_phases/ReceptionUI';
import DepartmentSelectUI from './ui_phases/DepartmentSelectUI';
import AgentViewUI from './ui_phases/AgentViewUI';
import PlanningUI from './ui_phases/PlanningUI';

const SceneManager: React.FC = () => {
  const phase = useStore((state) => state.phase);

  // We render null for LANDING as that is handled by the 2D overlay
  // The room is visible in background, but no 3D interactive UI elements yet.
  
  return (
    <group>
      {phase === AppPhase.RECEPTION && <ReceptionUI />}
      {phase === AppPhase.DEPARTMENTS && <DepartmentSelectUI />}
      {phase === AppPhase.AGENT_VIEW && <AgentViewUI />}
      {phase === AppPhase.PLANNING && <PlanningUI />}
    </group>
  );
};

export default SceneManager;