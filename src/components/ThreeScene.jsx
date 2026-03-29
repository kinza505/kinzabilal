import { Canvas } from "@react-three/fiber";

function ThreeScene() {
  return (
    <Canvas>
      <mesh>
        <boxGeometry />
        <meshStandardMaterial color="blue" />
      </mesh>
    </Canvas>
  );
}

export default ThreeScene;