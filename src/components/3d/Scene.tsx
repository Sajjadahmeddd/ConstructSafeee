import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Environment, Grid } from '@react-three/drei';
import Building3D from './Building3D';

const Scene = () => {
  return (
    <div className="w-full h-full">
      <Canvas shadows>
        <PerspectiveCamera makeDefault position={[20, 15, 20]} fov={50} />
        
        {/* Lighting */}
        <ambientLight intensity={0.4} />
        <directionalLight
          position={[10, 20, 10]}
          intensity={1}
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
        />
        <directionalLight position={[-10, 10, -10]} intensity={0.3} />
        
        {/* Environment for reflections */}
        <Environment preset="city" />
        
        {/* Building */}
        <Building3D />
        
        {/* Grid helper */}
        <Grid 
          args={[30, 30]} 
          cellColor="#1e293b" 
          sectionColor="#14b8a6" 
          fadeDistance={40}
          fadeStrength={1}
          position={[0, -2, 0]}
        />
        
        {/* Camera controls */}
        <OrbitControls
          enablePan={true}
          enableZoom={true}
          enableRotate={true}
          minDistance={15}
          maxDistance={60}
          maxPolarAngle={Math.PI / 2.1}
          target={[0, 15, 0]}
        />
      </Canvas>
    </div>
  );
};

export default Scene;
