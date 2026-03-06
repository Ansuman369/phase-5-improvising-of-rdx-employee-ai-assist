import React, { useState, useEffect } from 'react';
import { Grid, useTexture } from '@react-three/drei';
import { DoubleSide } from 'three';

const IMAGE_URLS = [
  "https://cdn.prod.website-files.com/61bcac7b8c69b74b8d5c2b99/6790a09c4da09d1d110e1296_5.jpg",
  "https://cdn.prod.website-files.com/61bcac7b8c69b74b8d5c2b99/6790a0ac320beb0319c762d6_6.jpg",
  "https://cdn.prod.website-files.com/61bcac7b8c69b74b8d5c2b99/64e73d56f25d4eca82ee4ed8_18.webp",
  "https://cdn.prod.website-files.com/61bcac7b8c69b74b8d5c2b99/64e73d5b4f98fdd7c336337b_11.webp",
  "https://cdn.prod.website-files.com/61bcac7b8c69b74b8d5c2b99/64df4251ebb04335b1e94801_33.webp",
  "https://cdn.prod.website-files.com/61bcac7b8c69b74b8d5c2b99/64df42798abd255d0757cfe8_35.webp"
];

// Slideshow Component
const WallSlideshow: React.FC<{ 
  position: [number, number, number]; 
  rotation?: [number, number, number]; 
  offsetIndex?: number;
  width: number;
  height: number;
}> = ({ position, rotation = [0, 0, 0], offsetIndex = 0, width, height }) => {
  const textures = useTexture(IMAGE_URLS);
  const [index, setIndex] = useState(offsetIndex);

  // Cycle images
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % textures.length);
    }, 4000); // Change every 4 seconds
    return () => clearInterval(timer);
  }, [textures.length]);

  return (
    <mesh position={position} rotation={rotation}>
      <planeGeometry args={[width, height]} />
      <meshBasicMaterial 
        map={textures[index]} 
        transparent 
        opacity={0.8} 
        side={DoubleSide}
      />
    </mesh>
  );
};

const CenterLogo: React.FC = () => {
  const texture = useTexture("https://cdn.prod.website-files.com/61bcac7a8c69b70a365c2b95/61bd75b19b88c723e7e612ad_Rubenius-wordmark.svg");
  return (
    <mesh position={[0, 4, -29.8]}>
      {/* Adjusted aspect ratio to be wider (approx 5.5:1) to prevent squeezing */}
      <planeGeometry args={[5.5, 1]} />
      <meshBasicMaterial 
        map={texture} 
        transparent 
        toneMapped={false}
        opacity={1}
      />
    </mesh>
  );
};

const Room: React.FC = () => {
  return (
    <group>
      {/* Floor - Lightened specifically to catch light */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[50, 60]} />
        <meshStandardMaterial color="#2a2a2a" roughness={0.4} metalness={0.6} />
      </mesh>

      {/* Grid Helper - High visibility */}
      <Grid 
        position={[0, 0.01, 0]} 
        args={[50, 60]} 
        cellSize={1} 
        cellThickness={1} 
        cellColor="#666666" 
        sectionSize={5} 
        sectionThickness={1.5} 
        sectionColor="#888888" 
        fadeDistance={40} 
        fadeStrength={1}
      />
      
      {/* Neon Pathway Grid */}
      <Grid 
        position={[0, 0.02, 0]} 
        args={[4, 60]} 
        cellSize={0}
        sectionSize={1}
        sectionThickness={1.5}
        sectionColor="#39ff14"
        fadeDistance={35}
        infiniteGrid
      />

      {/* Ceiling */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 8, 0]}>
        <planeGeometry args={[50, 60]} />
        <meshStandardMaterial color="#111111" />
      </mesh>

      {/* CENTER WALL BACKGROUND - Positioned at -30 for better visibility */}
      <mesh position={[0, 4, -30]} receiveShadow>
        <planeGeometry args={[50, 8]} />
        <meshStandardMaterial color="#1a1a1a" roughness={0.7} />
      </mesh>

      {/* Center Wall Logo */}
      <CenterLogo />

      {/* LEFT WALL BACKGROUND - Narrower (X=-14) and Deep (Z=-12) to fit FOV */}
      <mesh position={[-14, 4, -12]} rotation={[0, Math.PI / 4, 0]}>
        <planeGeometry args={[30, 8]} />
        <meshStandardMaterial color="#1a1a1a" roughness={0.7} />
      </mesh>
      {/* Left Slideshow Projection */}
      <WallSlideshow 
        position={[-13.9, 4, -11.9]} 
        rotation={[0, Math.PI / 4, 0]}
        width={30} 
        height={8}
        offsetIndex={2}
      />

      {/* RIGHT WALL BACKGROUND - Narrower (X=14) and Deep (Z=-12) to fit FOV */}
      <mesh position={[14, 4, -12]} rotation={[0, -Math.PI / 4, 0]}>
        <planeGeometry args={[30, 8]} />
        <meshStandardMaterial color="#1a1a1a" roughness={0.7} />
      </mesh>
      {/* Right Slideshow Projection */}
      <WallSlideshow 
        position={[13.9, 4, -11.9]} 
        rotation={[0, -Math.PI / 4, 0]}
        width={30} 
        height={8}
        offsetIndex={4}
      />

    </group>
  );
};

export default Room;