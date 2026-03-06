import React, { useRef, useState, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text, Float, RoundedBox } from '@react-three/drei';
import { Mesh } from 'three';
import * as THREE from 'three';
import HtmlPanel from '../HtmlPanel';
import { motion } from 'framer-motion';
import { useStore } from '../../../store/useStore';

// --- CUSTOM 3D ICONS ---

const SheetIcon = () => (
  <group>
    {/* 4-Square Grid Pattern */}
    <mesh position={[-0.22, 0.22, 0]}>
      <planeGeometry args={[0.35, 0.35]} />
      <meshBasicMaterial color="black" />
    </mesh>
    <mesh position={[0.22, 0.22, 0]}>
      <planeGeometry args={[0.35, 0.35]} />
      <meshBasicMaterial color="black" />
    </mesh>
    <mesh position={[-0.22, -0.22, 0]}>
      <planeGeometry args={[0.35, 0.35]} />
      <meshBasicMaterial color="black" />
    </mesh>
    <mesh position={[0.22, -0.22, 0]}>
      <planeGeometry args={[0.35, 0.35]} />
      <meshBasicMaterial color="black" />
    </mesh>
  </group>
);

const DocIcon = () => (
  <group>
    {/* Document Background */}
    <mesh position={[0, 0, 0]}>
       <planeGeometry args={[0.65, 0.85]} />
       <meshBasicMaterial color="black" />
    </mesh>
    {/* Text Lines */}
    <mesh position={[0, 0.2, 0.01]}>
       <planeGeometry args={[0.45, 0.06]} />
       <meshBasicMaterial color="#00f0ff" />
    </mesh>
    <mesh position={[0, 0, 0.01]}>
       <planeGeometry args={[0.45, 0.06]} />
       <meshBasicMaterial color="#00f0ff" />
    </mesh>
    <mesh position={[0, -0.2, 0.01]}>
       <planeGeometry args={[0.45, 0.06]} />
       <meshBasicMaterial color="#00f0ff" />
    </mesh>
  </group>
);

const SlideIcon = () => (
  <group>
    {/* Slide Background */}
    <mesh position={[0, 0, 0]}>
       <planeGeometry args={[0.9, 0.6]} />
       <meshBasicMaterial color="black" />
    </mesh>
    {/* Chart / Play Graphic */}
    <mesh position={[-0.2, 0.05, 0.01]}>
       <planeGeometry args={[0.15, 0.3]} />
       <meshBasicMaterial color="#00f0ff" />
    </mesh>
    <mesh position={[0, 0.1, 0.01]}>
       <planeGeometry args={[0.15, 0.4]} />
       <meshBasicMaterial color="#00f0ff" />
    </mesh>
    <mesh position={[0.2, 0.15, 0.01]}>
       <planeGeometry args={[0.15, 0.5]} />
       <meshBasicMaterial color="#00f0ff" />
    </mesh>
  </group>
);

// --- MAIN CUBE COMPONENT ---

const NeonCube: React.FC<{ 
  position: [number, number, number]; 
  label: string;
  icon: React.ReactNode;
  onClick: () => void; 
}> = ({ position, label, icon, onClick }) => {
  const meshRef = useRef<Mesh>(null);
  const [hovered, setHover] = useState(false);
  const neonGreen = "#00f0ff";

  const boxGeometry = useMemo(() => new THREE.BoxGeometry(0.75, 0.75, 0.75), []);
  const edgesGeometry = useMemo(() => new THREE.EdgesGeometry(boxGeometry), [boxGeometry]);

  useFrame((state, delta) => {
    if (meshRef.current) {
      const t = state.clock.elapsedTime;
      meshRef.current.rotation.y = Math.sin(t * 0.3) * 0.15;
      meshRef.current.rotation.x = Math.cos(t * 0.2) * 0.1;
      const targetScale = hovered ? 1.2 : 1;
      meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), delta * 8);
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.1} floatIntensity={0.5} floatingRange={[-0.1, 0.1]}>
      <group position={position}>
        <mesh 
          ref={meshRef}
          geometry={boxGeometry}
          onPointerOver={(e) => { e.stopPropagation(); setHover(true); document.body.style.cursor = 'pointer'; }}
          onPointerOut={(e) => { setHover(false); document.body.style.cursor = 'auto'; }}
          onClick={onClick}
        >
          <meshStandardMaterial 
            color={neonGreen}
            emissive={neonGreen}
            emissiveIntensity={hovered ? 2 : 0.6}
            toneMapped={false} 
            roughness={0.2}
            metalness={0.5}
          />
          <lineSegments geometry={edgesGeometry}>
            <meshBasicMaterial color="#ffffff" transparent opacity={hovered ? 0.9 : 0.3} />
          </lineSegments>
          
          <group position={[0, 0, 0.38]} scale={[0.5, 0.5, 0.5]}>
             {icon}
          </group>
        </mesh>
        
        <group position={[0, -0.8, 0]}>
            <Text
              fontSize={0.12}
              color={hovered ? neonGreen : "white"}
              anchorX="center"
              anchorY="middle"
              letterSpacing={0.1}
            >
              {label}
            </Text>
            <mesh position={[0, -0.1, 0]}>
                <planeGeometry args={[hovered ? 1.0 : 0.4, 0.015]} />
                <meshBasicMaterial color={neonGreen} transparent opacity={hovered ? 1 : 0.6} />
            </mesh>
        </group>
      </group>
    </Float>
  );
};

// --- GOOGLE DOCS UI COMPONENTS ---

const DocsHeader = ({ title, type, onClose }: { title: string, type: 'Docs' | 'Sheets' | 'Slides', onClose: () => void }) => {
  const color = type === 'Sheets' ? '#188038' : type === 'Slides' ? '#F4B400' : '#4285F4';
  
  return (
    <div className="flex flex-col bg-[#F9FBFD] border-b border-[#e1e5ea] select-none text-black">
      {/* Top Row */}
      <div className="flex items-center justify-between px-4 py-2">
        <div className="flex items-center gap-4">
          {/* Doc Icon */}
          <div className="w-9 h-9 rounded flex items-center justify-center text-white text-xl font-bold" style={{ backgroundColor: color }}>
             <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                <path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/>
             </svg>
          </div>
          
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-[18px] text-[#1f1f1f] leading-tight font-normal">{title}</h1>
              <div className="flex gap-2 text-gray-400">
                <svg className="w-4 h-4 hover:text-yellow-400 cursor-pointer" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
              </div>
            </div>
            <div className="flex gap-4 text-[13px] text-[#444746] mt-1">
              {['File', 'Edit', 'View', 'Insert', 'Format', 'Tools', 'Extensions', 'Help'].map(item => (
                <span key={item} className="cursor-pointer hover:bg-gray-200 px-1 rounded transition-colors">{item}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button className="bg-[#c2e7ff] hover:bg-[#b3d7ef] text-[#001d35] px-6 py-2 rounded-full font-sans text-sm font-medium transition-colors flex items-center gap-2">
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 8a3 3 0 100-6 3 3 0 000 6zM6 15a3 3 0 100-6 3 3 0 000 6zM18 22a3 3 0 100-6 3 3 0 000 6zM8.59 13.51l6.83 3.98m-.01-10.98l-6.82 3.98"/></svg>
            Share
          </button>
          
          <div className="w-9 h-9 rounded-full bg-purple-600 text-white flex items-center justify-center text-sm font-medium border-2 border-white ring-2 ring-gray-100">
            R
          </div>
          
          {/* Close for the App */}
          <button onClick={onClose} className="ml-2 w-8 h-8 flex items-center justify-center rounded-full hover:bg-red-100 text-gray-500 hover:text-red-600 transition-colors">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>
      </div>

      {/* Toolbar */}
      <div className="mx-3 mb-2 bg-[#edf2fa] rounded-full px-4 h-[44px] flex items-center gap-4 text-[#444746]">
         <div className="flex gap-2 border-r border-gray-300 pr-3">
             <button className="p-1 hover:bg-[#dce3f0] rounded"><svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6"/></svg></button>
             <button className="p-1 hover:bg-[#dce3f0] rounded"><svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10H11a8 8 0 00-8 8v2M21 10l-6 6m6-6l-6-6"/></svg></button>
             <button className="p-1 hover:bg-[#dce3f0] rounded"><svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9V2h12v7M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2"/><path d="M6 14h12v8H6z"/></svg></button>
         </div>
         
         <div className="flex gap-3 items-center border-r border-gray-300 pr-3">
             <div className="flex items-center gap-1 bg-white px-2 py-1 rounded border border-gray-300 text-sm w-24 justify-between cursor-pointer hover:bg-gray-50">
                <span>100%</span><svg className="w-3 h-3" viewBox="0 0 24 24" fill="currentColor"><path d="M7 10l5 5 5-5z"/></svg>
             </div>
             <div className="flex items-center gap-1 bg-white px-2 py-1 rounded border border-gray-300 text-sm w-32 justify-between cursor-pointer hover:bg-gray-50">
                <span>Normal text</span><svg className="w-3 h-3" viewBox="0 0 24 24" fill="currentColor"><path d="M7 10l5 5 5-5z"/></svg>
             </div>
             <div className="flex items-center gap-1 bg-white px-2 py-1 rounded border border-gray-300 text-sm w-28 justify-between cursor-pointer hover:bg-gray-50">
                <span>Arial</span><svg className="w-3 h-3" viewBox="0 0 24 24" fill="currentColor"><path d="M7 10l5 5 5-5z"/></svg>
             </div>
         </div>

         <div className="flex gap-1 border-r border-gray-300 pr-3 text-sm font-serif">
             <button className="w-7 h-7 flex items-center justify-center hover:bg-[#dce3f0] rounded font-bold">B</button>
             <button className="w-7 h-7 flex items-center justify-center hover:bg-[#dce3f0] rounded italic">I</button>
             <button className="w-7 h-7 flex items-center justify-center hover:bg-[#dce3f0] rounded underline">U</button>
             <button className="w-7 h-7 flex items-center justify-center hover:bg-[#dce3f0] rounded text-[#4285F4] border-b-2 border-[#4285F4]">A</button>
         </div>

         <div className="flex gap-1">
             <button className="p-1 hover:bg-[#dce3f0] rounded"><svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 6h18M3 12h18M3 18h12"/></svg></button>
             <button className="p-1 hover:bg-[#dce3f0] rounded"><svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 6h18M3 12h18M3 18h18"/></svg></button>
             <button className="p-1 hover:bg-[#dce3f0] rounded"><svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 6h18M3 12h18M9 18h12"/></svg></button>
         </div>
      </div>
    </div>
  );
};

const PlanningUI: React.FC = () => {
  const [activeSheetUrl, setActiveSheetUrl] = useState<string | null>(null);
  const [activeLabel, setActiveLabel] = useState<string>('');
  const [activeType, setActiveType] = useState<'Docs' | 'Sheets' | 'Slides'>('Docs');
  const setFocusedView = useStore((state) => state.setFocusedView);

  const handleInteraction = (label: string, url?: string, type: 'Docs' | 'Sheets' | 'Slides' = 'Docs') => {
    console.log(`Navigation Sequence Initiated: ${label} [${type}]`);
    if (url) {
        setActiveSheetUrl(url);
        setActiveLabel(label);
        setActiveType(type);
        
        // Dispatch specific view target based on type
        if (type === 'Sheets') {
          setFocusedView('VIEW_LEFT_WALL');
        } else if (type === 'Slides') {
          setFocusedView('VIEW_RIGHT_WALL');
        } else {
          setFocusedView('VIEW_CENTER_WALL');
        }
    }
  };

  const handleClose = () => {
      setActiveSheetUrl(null);
      setFocusedView(null);
  };

  // Calculate transform to stick to the correct walls (World Coordinates)
  // These should roughly match the wall positions defined in Room.tsx
  const getPanelTransform = () => {
      switch(activeType) {
          case 'Sheets':
              // Left Wall is at X=-14, Z=-12, Rot=45deg.
              // We place UI slightly in front.
              return {
                  position: [-13.2, 4, -11.2] as [number, number, number],
                  rotation: [0, Math.PI / 4, 0] as [number, number, number]
              };
          case 'Slides':
              // Right Wall is at X=14, Z=-12, Rot=-45deg.
              return {
                  position: [13.2, 4, -11.2] as [number, number, number],
                  rotation: [0, -Math.PI / 4, 0] as [number, number, number]
              };
          case 'Docs':
          default:
              // Center Wall is at Z=-30.
              // We place UI slightly in front (-28) to avoid clipping.
              return {
                  position: [0, 4, -28] as [number, number, number],
                  rotation: [0, 0, 0] as [number, number, number]
              };
      }
  };

  const { position: worldPos, rotation } = activeSheetUrl ? getPanelTransform() : { position: [0,0,0], rotation: [0,0,0] };
  
  // Convert World Position to Local Position relative to the PlanningUI Group
  // Group is at [0, 1.4, -13.5]
  const localPos: [number, number, number] = [
    worldPos[0],
    worldPos[1] - 1.4,
    worldPos[2] - (-13.5)
  ];

  return (
    // Moving the whole planning group to the back of the room (Z=-13.5)
    <group position={[0, 1.4, -13.5]}>
      
      {/* Navigation Cubes - Hidden when sheet is active */}
      <group visible={!activeSheetUrl}>
          {/* Left: Google Sheets */}
          <NeonCube 
            position={[-1.4, 0, 0]} 
            label="GOOGLE SHEETS" 
            icon={<SheetIcon />}
            onClick={() => handleInteraction('Fiscal Reports 2026', 'https://docs.google.com/spreadsheets/d/124bleC5lZBnBiXmm-JCujNB7SBilB5-i9iDHVZuqgUA/preview?gid=0', 'Sheets')}
          />
          
          {/* Center: Google Docs */}
          <NeonCube 
            position={[0, 0, 0]} 
            label="GOOGLE DOCS" 
            icon={<DocIcon />}
            onClick={() => handleInteraction('Ai & Tech Events 2026', 'https://docs.google.com/document/d/17vsozebTXIwT3d41cySJvL89KmtVfFtDcG_fdG0RkO0/preview', 'Docs')}
          />
          
          {/* Right: Google Slides */}
          <NeonCube 
            position={[1.4, 0, 0]} 
            label="GOOGLE SLIDES" 
            icon={<SlideIcon />}
            // UPDATED LINK TO PREVIEW MODE
            onClick={() => handleInteraction('Q3 Roadmap', 'https://docs.google.com/presentation/d/1G55ABRs3LydEQIGfP3vdi4vK1_VhFN7WQvU4GvzGfQ8/preview', 'Slides')}
          />
      </group>

      {/* Floating Application Window */}
      {activeSheetUrl && (
        <group 
            position={localPos} 
            rotation={rotation}
        >
            
            {/* Rounded Backing Panel */}
            {/* Radius updated to 0.35 to match ~30px pixel radius */}
            <RoundedBox args={[13, 9.2, 0.05]} radius={0.35} smoothness={4} position={[0, 0, -0.05]}>
                <meshBasicMaterial color="#000000" opacity={0.5} transparent />
            </RoundedBox>

            {/* Google Workspace Styled UI */}
            <HtmlPanel position={[0, 0, 0]} distanceFactor={4} transform>
               <motion.div
                 initial={{ opacity: 0, scale: 0.95 }}
                 animate={{ opacity: 1, scale: 1 }}
                 exit={{ opacity: 0, scale: 0.9 }}
                 // Updated to rounded-[30px]
                 className="w-[1200px] h-[850px] bg-[#F9FBFD] rounded-[30px] shadow-2xl flex flex-col overflow-hidden font-sans"
               >
                 {/* Google Workspace Header */}
                 <DocsHeader title={activeLabel} type={activeType} onClose={handleClose} />
                 
                 {/* Document View Area (Paper Background) */}
                 <div className="flex-1 bg-[#F9FBFD] relative flex justify-center p-6 overflow-y-auto custom-scrollbar">
                    {/* The "Paper" Container */}
                    <div className="bg-white w-[850px] h-full shadow-sm border border-gray-200">
                      <iframe 
                        src={activeSheetUrl}
                        className="w-full h-full border-none"
                        title="Google Workspace Embed"
                        allow="autoplay; clipboard-write; encrypted-media; fullscreen"
                        sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-presentation"
                      />
                    </div>
                 </div>
               </motion.div>
            </HtmlPanel>
        </group>
      )}

    </group>
  );
};

export default PlanningUI;