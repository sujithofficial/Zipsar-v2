"use client";
import { useRef, useEffect, useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Icosahedron, Wireframe } from "@react-three/drei";

export default function Scene() {
  const { camera } = useThree();
  const pointsRef = useRef<THREE.Points>(null);
  const matrixGroupRef = useRef<THREE.Group>(null);

  // Generate 4000 3D particles for the deep space environment
  const particlesCount = 4000;
  const positions = useMemo(() => {
    const p = new Float32Array(particlesCount * 3);
    for (let i = 0; i < particlesCount * 3; i++) {
      p[i] = (Math.random() - 0.5) * 30; // Spread out over 30 units
    }
    return p;
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Master 3D Timeline linked to document body scroll
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: document.body,
        start: "top top",
        end: "bottom bottom",
        scrub: 1,
      },
    });

    // Fly-through effect: Push the camera through the particles
    tl.to(camera.position, { z: -15, ease: "none" }, 0);

    // Rotate the Core Matrix geometry globally on scroll
    if (matrixGroupRef.current) {
      tl.to(matrixGroupRef.current.rotation, { y: Math.PI * 4, x: Math.PI * 2, ease: "none" }, 0);
    }

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, [camera]);

  // Idle animations (Runs every frame regardless of scroll)
  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (pointsRef.current) {
      pointsRef.current.rotation.y = time * 0.05;
      pointsRef.current.rotation.x = time * 0.02;
    }
  });

  return (
    <>
      {/* The Particle Universe */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" count={particlesCount} array={positions} itemSize={3} />
        </bufferGeometry>
        <pointsMaterial size={0.03} color="#9333ea" transparent opacity={0.6} sizeAttenuation />
      </points>

      {/* The "Core Matrix" Placeholder. 
        Once you build your custom model in Blender, replace this <group> with your <primitive object={scene} /> 
      */}
      <group ref={matrixGroupRef} position={[3, 0, 2]}>
        <Icosahedron args={[1.5, 1]}>
          <meshStandardMaterial color="#050505" />
          <Wireframe thickness={0.03} stroke={"#3b82f6"} />
        </Icosahedron>
      </group>
    </>
  );
}
