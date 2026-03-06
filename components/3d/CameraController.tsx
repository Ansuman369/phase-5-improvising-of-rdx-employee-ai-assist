import { useFrame, useThree } from '@react-three/fiber';
import { Vector3 } from 'three';
import { useRef, useEffect } from 'react';
import { useStore } from '../../store/useStore';
import { AppPhase } from '../../types';

const CameraController = () => {
  const { camera, gl } = useThree();
  const phase = useStore((state) => state.phase);
  const focusedView = useStore((state) => state.focusedView);
  
  // State for drag logic
  const isDragging = useRef(false);
  const yaw = useRef(0);
  const pitch = useRef(0);
  const zoom = useRef(0); // Track zoom level
  
  // Use a ref to access current focusedView inside event listeners without re-binding
  const focusedViewRef = useRef(focusedView);
  useEffect(() => { focusedViewRef.current = focusedView; }, [focusedView]);

  // Reset zoom when phase or view changes
  useEffect(() => {
    zoom.current = 0;
  }, [phase, focusedView]);

  // Target positions for different phases
  const targetPos = useRef(new Vector3(0, 1.5, 8));
  const currentLookAt = useRef(new Vector3(0, 1, 0));

  useEffect(() => {
    const canvas = gl.domElement;

    const handleDown = (e: PointerEvent) => {
      // Only primary button (left click)
      if (e.isPrimary) {
        isDragging.current = true;
        canvas.style.cursor = 'grabbing';
      }
    };

    const handleUp = () => {
      isDragging.current = false;
      canvas.style.cursor = 'auto';
    };

    const handleMove = (e: PointerEvent) => {
      if (!isDragging.current) return;

      const sensitivity = 0.0025;
      
      // Update rotation values based on mouse movement
      // We subtract movementX to mimic standard "look" controls (drag left to look left)
      yaw.current -= e.movementX * sensitivity;
      pitch.current += e.movementY * sensitivity;

      // Vertical clamping
      pitch.current = Math.max(-0.3, Math.min(0.3, pitch.current));
    };

    const handleWheel = (e: WheelEvent) => {
        e.preventDefault();
        
        // Zoom sensitivity
        const zoomSpeed = 0.005;
        
        // Update zoom level (Negative deltaY is scrolling up/forward -> Zoom In)
        zoom.current -= e.deltaY * zoomSpeed;

        // Clamp zoom range (Mild effect: -2 to +4 units)
        zoom.current = Math.max(-2, Math.min(4, zoom.current));
    };

    canvas.addEventListener('pointerdown', handleDown);
    window.addEventListener('pointerup', handleUp);
    window.addEventListener('pointermove', handleMove);
    canvas.addEventListener('wheel', handleWheel, { passive: false });

    return () => {
      canvas.removeEventListener('pointerdown', handleDown);
      window.removeEventListener('pointerup', handleUp);
      window.removeEventListener('pointermove', handleMove);
      canvas.removeEventListener('wheel', handleWheel);
      canvas.style.cursor = 'auto';
    };
  }, [gl]);
  
  useFrame((state, delta) => {
    // Determine constraints based on current view
    const maxViewAngle = focusedView ? Math.PI / 12 : Math.PI / 2; // 15deg vs 90deg

    // Soft clamp yaw to current limits
    // We do this in useFrame to handle state changes (e.g. focusedView changing) gracefully
    if (Math.abs(yaw.current) > maxViewAngle) {
       yaw.current = Math.max(-maxViewAngle, Math.min(maxViewAngle, yaw.current));
    }

    // Define base positions per phase and focused views
    
    // Default Base Position & Default Forward Look Vector (Relative to camera)
    let baseLookDir = new Vector3(0, 0, -1); // Looking forward -Z by default

    if (focusedView === 'VIEW_CENTER_WALL' || focusedView === 'SHEET_WALL') {
        // Look at the back wall closely (Wall is at -30, UI at -28)
        // Move camera closer to maintain legibility. Camera at -16 gives ~12 units distance.
        targetPos.current.set(0, 4, -16);
        // Base look is straight ahead
    } 
    else if (focusedView === 'VIEW_LEFT_WALL') {
        // UI at [-13.2, 4, -11.2]. Wall Normal roughly (0.7, 0, 0.7).
        // Position camera along normal ~8-10 units away.
        targetPos.current.set(-5, 4, -3);
        // Base look needs to be rotated 45deg to face wall
        baseLookDir.set(-0.707, 0, -0.707);
    }
    else if (focusedView === 'VIEW_RIGHT_WALL') {
        // UI at [13.2, 4, -11.2]. Wall Normal roughly (-0.7, 0, 0.7).
        targetPos.current.set(5, 4, -3);
        // Base look needs to be rotated -45deg to face wall
        baseLookDir.set(0.707, 0, -0.707);
    }
    else {
        // Progressive Depth Positions for "Moving Forward" effect
        let baseZ = 8;
        let baseY = 1.5;
        let baseX = 0;
        
        if (phase === AppPhase.LANDING) {
            baseZ = 20; 
        } else if (phase === AppPhase.RECEPTION) {
            // UI is at Z=0. Camera at Z=8. Distance = 8.
            baseZ = 8;
        } else if (phase === AppPhase.DEPARTMENTS) {
            // UI is at Z=-5. Camera at Z=2. Distance = 7.
            baseZ = 2;
        } else if (phase === AppPhase.AGENT_VIEW) {
            // UI is at Z=-10. Camera at Z=-3. Distance = 7.
            baseZ = -3;
        } else if (phase === AppPhase.PLANNING) {
            // UI is at Z=-13.5. Camera at Z=-2. Distance = 11.5.
            baseZ = -2;
        }

        targetPos.current.set(baseX, baseY, baseZ);
    }

    // Apply the drag rotation (yaw/pitch) to the base look direction
    // Rotate around Y axis for Yaw
    const finalLookDir = baseLookDir.clone().applyAxisAngle(new Vector3(0, 1, 0), yaw.current);
    
    // Add vertical pitch
    finalLookDir.y += pitch.current;
    
    // Normalize logic ensures zoom moves at consistent speed regardless of rotation
    finalLookDir.normalize();

    // Apply Zoom: Move targetPos along the viewing vector
    targetPos.current.addScaledVector(finalLookDir, zoom.current);

    // Calculate the actual point in 3D space to look at
    // Target = CameraPosition + Direction * Distance
    const lookDistance = 10;
    const targetLookAtPoint = targetPos.current.clone().add(finalLookDir.multiplyScalar(lookDistance));

    // Smoothly interpolate camera position
    camera.position.lerp(targetPos.current, 2.5 * delta);
    
    // Smoothly interpolate lookAt target
    currentLookAt.current.lerp(targetLookAtPoint, 4 * delta);
    camera.lookAt(currentLookAt.current);
  });

  return null;
};

export default CameraController;