import { useRef, useState } from 'react';
import { Mesh, BoxGeometry } from 'three';
import { useBuildingStore } from '@/stores/buildingStore';

interface FloorProps {
  floorNumber: number;
  position: [number, number, number];
  label: string;
}

const Floor = ({ floorNumber, position, label }: FloorProps) => {
  const meshRef = useRef<Mesh>(null);
  const [isHovered, setIsHovered] = useState(false);
  const { selectedFloor, hoveredFloor, setSelectedFloor, setHoveredFloor } = useBuildingStore();
  
  const isSelected = selectedFloor === floorNumber;
  const isHoveredState = hoveredFloor === floorNumber;

  const handleClick = (e: any) => {
    e.stopPropagation();
    setSelectedFloor(floorNumber);
  };

  const handlePointerOver = (e: any) => {
    e.stopPropagation();
    setIsHovered(true);
    setHoveredFloor(floorNumber);
    document.body.style.cursor = 'pointer';
  };

  const handlePointerOut = () => {
    setIsHovered(false);
    setHoveredFloor(null);
    document.body.style.cursor = 'auto';
  };

  // Color based on state
  const getColor = () => {
    if (isSelected) return '#14b8a6'; // primary color
    if (isHoveredState || isHovered) return '#2dd4bf'; // lighter primary
    return '#1e293b'; // card color
  };

  const opacity = isSelected ? 0.9 : isHoveredState || isHovered ? 0.8 : 0.7;

  return (
    <group position={position}>
      {/* Main floor slab */}
      <mesh
        ref={meshRef}
        onClick={handleClick}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
      >
        <boxGeometry args={[10, 0.3, 10]} />
        <meshStandardMaterial 
          color={getColor()} 
          transparent 
          opacity={opacity}
          roughness={0.5}
          metalness={0.3}
        />
      </mesh>

      {/* Floor edges/frame */}
      <lineSegments>
        <edgesGeometry attach="geometry" args={[new BoxGeometry(10, 0.3, 10)]} />
        <lineBasicMaterial attach="material" color="#14b8a6" linewidth={2} />
      </lineSegments>

      {/* Support columns at corners */}
      {[-4.5, 4.5].map((x) =>
        [-4.5, 4.5].map((z) => (
          <mesh key={`${x}-${z}`} position={[x, -0.5, z]}>
            <cylinderGeometry args={[0.2, 0.2, 3.5, 8]} />
            <meshStandardMaterial color="#475569" roughness={0.7} />
          </mesh>
        ))
      )}
    </group>
  );
};

export default Floor;
