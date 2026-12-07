"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

function Orb() {
  const mesh = useRef<THREE.Mesh>(null);
  const points = useRef<THREE.Points>(null);

  const particleGeo = useMemo(() => {
    const count = 900;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 2.2 + Math.random() * 3.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return geo;
  }, []);

  useFrame((state, delta) => {
    if (mesh.current) {
      mesh.current.rotation.x += delta * 0.12;
      mesh.current.rotation.y += delta * 0.18;
    }
    if (points.current) {
      points.current.rotation.y -= delta * 0.03;
    }
    const { x, y } = state.pointer;
    if (mesh.current) {
      mesh.current.rotation.z = THREE.MathUtils.lerp(
        mesh.current.rotation.z,
        x * 0.4,
        0.05
      );
      mesh.current.position.y = THREE.MathUtils.lerp(
        mesh.current.position.y,
        y * 0.5,
        0.05
      );
    }
  });

  return (
    <group>
      <mesh ref={mesh} position={[0, 0, 0]}>
        <icosahedronGeometry args={[1.35, 24]} />
        <meshStandardMaterial
          color="#7c3aed"
          wireframe
          transparent
          opacity={0.28}
          emissive="#7c3aed"
          emissiveIntensity={0.35}
        />
      </mesh>
      <mesh position={[0, 0, 0]}>
        <icosahedronGeometry args={[0.9, 16]} />
        <meshStandardMaterial
          color="#0ea5e9"
          wireframe
          transparent
          opacity={0.5}
          emissive="#0ea5e9"
          emissiveIntensity={0.4}
        />
      </mesh>
      <points ref={points} geometry={particleGeo}>
        <pointsMaterial
          color="#a78bfa"
          size={0.025}
          transparent
          opacity={0.7}
          sizeAttenuation
        />
      </points>
      <ambientLight intensity={0.4} />
      <pointLight position={[6, 6, 6]} intensity={80} color="#a78bfa" />
      <pointLight position={[-6, -4, -4]} intensity={60} color="#38bdf8" />
    </group>
  );
}

export default function HeroScene() {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 5.2], fov: 45 }}
      gl={{ antialias: true, alpha: true }}
      className="!absolute inset-0"
    >
      <Orb />
    </Canvas>
  );
}
