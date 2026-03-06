import React from 'react';
import { Html } from '@react-three/drei';

interface HtmlPanelProps {
  children: React.ReactNode;
  position: [number, number, number];
  transform?: boolean;
  distanceFactor?: number;
  className?: string;
}

const HtmlPanel: React.FC<HtmlPanelProps> = ({ 
  children, 
  position, 
  transform = true, 
  distanceFactor = 5,
  className = ""
}) => {
  return (
    <Html
      position={position}
      transform={transform}
      distanceFactor={distanceFactor}
      // Removed occlude="blending" to ensure UI is always visible
      className={`select-none ${className}`}
      zIndexRange={[100, 0]}
      center // This centers the HTML content on the 3D position anchor
    >
      <div className="text-white font-mono antialiased">
        {children}
      </div>
    </Html>
  );
};

export default HtmlPanel;