import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { PerspectiveCamera, Environment, Text } from '@react-three/drei';
import Room from './Room';
import SceneManager from './SceneManager';
import CameraController from './CameraController';

// Simple fallback component to show if something is loading
const Loader = () => (
  <Text position={[0, 0, 0]} fontSize={0.5} color="#39ff14">
    SYSTEM LOADING...
  </Text>
);

const SceneContainer: React.FC = () => {
  return (
    <Canvas shadows className="w-full h-full bg-dark-900">
      <Suspense fallback={<Loader />}>
        <PerspectiveCamera makeDefault position={[0, 1.5, 8]} fov={50} />
        <CameraController />
        
        {/* Atmospheric Lighting - Optimized for visibility */}
        <ambientLight intensity={1.5} color="#ffffff" />
        <pointLight position={[0, 5, 0]} intensity={3.0} color="#39ff14" distance={30} decay={1} />
        <spotLight 
          position={[0, 10, 5]} 
          angle={0.8} 
          penumbra={0.5} 
          intensity={4.0} 
          castShadow 
          color="#ffffff"
        />
        {/* Back fill light */}
        <pointLight position={[0, 2, -5]} intensity={1.0} color="#4ade80" distance={20} />
        
        <Room />
        <SceneManager />
        
        {/* Environment for reflections */}
        <Environment preset="city" environmentIntensity={1.0} />

        {/* Fog pushed back to ensure foreground is clear */}
        <fog attach="fog" args={['#050505', 10, 50]} />
      </Suspense>
    </Canvas>
  );
};

export default SceneContainer;