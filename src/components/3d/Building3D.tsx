import Floor from './Floor';

const FLOOR_HEIGHT = 3.5;

const FLOORS = [
  { id: 1, name: "Basement", label: "B" },
  { id: 2, name: "Ground Floor", label: "G" },
  { id: 3, name: "Floor 1", label: "1" },
  { id: 4, name: "Floor 2", label: "2" },
  { id: 5, name: "Floor 3", label: "3" },
  { id: 6, name: "Floor 4", label: "4" },
  { id: 7, name: "Floor 5", label: "5" },
  { id: 8, name: "Floor 6", label: "6" },
  { id: 9, name: "Floor 7", label: "7" },
  { id: 10, name: "Floor 8", label: "8" },
];

const Building3D = () => {
  return (
    <group position={[0, 0, 0]}>
      {FLOORS.map((floor, index) => (
        <Floor
          key={floor.id}
          floorNumber={floor.id}
          position={[0, index * FLOOR_HEIGHT, 0]}
          label={floor.label}
        />
      ))}
      
      {/* Ground plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2, 0]} receiveShadow>
        <planeGeometry args={[30, 30]} />
        <meshStandardMaterial color="#0f172a" roughness={0.8} />
      </mesh>
    </group>
  );
};

export default Building3D;
