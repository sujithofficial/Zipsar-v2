"use client";
import { Canvas } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import Scene from "./Scene";

export default function CanvasLayer() {
  return (
    <Canvas
      camera={{ position: [0, 0, 8], fov: 45 }}
      dpr={[1, 2]} 
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.2} />
      <directionalLight position={[10, 10, 10]} intensity={2} color="#3b82f6" />
      <directionalLight position={[-10, -10, -10]} intensity={1.5} color="#9333ea" />
      <Environment preset="city" />
      
      <Scene />
    </Canvas>
  );
}
