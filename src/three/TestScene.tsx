
import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Grid } from "@react-three/drei";
import * as THREE from "three";

// Animated 3D object
function RotatingCube() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.3;
      meshRef.current.rotation.y += delta * 0.5;
    }
  });

  return (
    <mesh ref={meshRef} position={[0, 1.5, 0]}>
      <boxGeometry args={[1.5, 1.5, 1.5]} />

      <meshStandardMaterial
        color="#7aa2f7"
        metalness={0.6}
        roughness={0.25}
      />
    </mesh>
  );
}

// Main 3D scene
export default function TestScene() {
  return (
    <div style={{ width: "100%", height: "500px" }}>
      <Canvas
        camera={{
          position: [4, 3, 5],
          fov: 45,
        }}
        dpr={[1, 1.5]}
      >
        {/* Background */}
        <color attach="background" args={["#0b0d17"]} />

        {/* Lighting */}
        <ambientLight intensity={0.8} />

        <directionalLight
          position={[5, 5, 5]}
          intensity={3}
          color="#7aa2f7"
        />

        <pointLight
          position={[-3, 3, -3]}
          intensity={20}
          color="#bb9af7"
        />

        {/* Animated object */}
        <RotatingCube />

        {/* Engineering grid */}
        <Grid
          args={[10, 10]}
          cellSize={0.5}
          cellThickness={0.5}
          cellColor="#414868"
          sectionSize={2}
          sectionThickness={1}
          sectionColor="#7aa2f7"
          fadeDistance={15}
          infiniteGrid
        />

        {/* Interactive camera */}
        <OrbitControls
          target={[0, 1, 0]}
          enableDamping
          enablePan={false}
          minDistance={3}
          maxDistance={10}
        />
      </Canvas>
    </div>
  );
}
