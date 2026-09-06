import { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

function InteractiveGroup() {
  const group = useRef<THREE.Group>(null);
  const { mouse } = useThree();

  useFrame((_, delta) => {
    if (!group.current) return;
    // Smooth lerp towards mouse position
    group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, mouse.y * 0.4, 2, delta);
    group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, mouse.x * 0.4, 2, delta);
  });

  return (
    <group ref={group}>
      {/* Central Floating Polyhedron */}
      <Float speed={2.5} rotationIntensity={0.8} floatIntensity={1.2}>
        <mesh position={[2.8, 0.2, 0]}>
          <icosahedronGeometry args={[1.6, 1]} />
          <meshStandardMaterial
            color="#0891b2"
            wireframe
            roughness={0.2}
            metalness={0.9}
            emissive="#06b6d4"
            emissiveIntensity={0.3}
          />
        </mesh>

        {/* Inner Glowing Core */}
        <mesh position={[2.8, 0.2, 0]}>
          <sphereGeometry args={[0.9, 32, 32]} />
          <MeshDistortMaterial
            color="#2563eb"
            speed={3}
            distort={0.4}
            roughness={0.15}
            metalness={0.7}
            emissive="#1d4ed8"
            emissiveIntensity={0.4}
            transparent
            opacity={0.8}
          />
        </mesh>
      </Float>

      {/* Floating Octahedron Satellite */}
      <Float speed={3.2} rotationIntensity={1.2} floatIntensity={2}>
        <mesh position={[4.6, 1.8, -1.2]} rotation={[0.5, 0.5, 0]}>
          <octahedronGeometry args={[0.7, 0]} />
          <meshStandardMaterial
            color="#7c3aed"
            wireframe
            roughness={0.1}
            metalness={0.9}
            emissive="#6d28d9"
            emissiveIntensity={0.4}
          />
        </mesh>
      </Float>

      {/* Floating Torus Knot Satellite */}
      <Float speed={1.8} rotationIntensity={0.9} floatIntensity={1.5}>
        <mesh position={[1.4, -2.2, -0.8]} rotation={[0.2, 0.4, 0]}>
          <torusGeometry args={[0.65, 0.18, 16, 64]} />
          <MeshDistortMaterial
            color="#0284c7"
            distort={0.25}
            speed={2}
            roughness={0.3}
            metalness={0.6}
            transparent
            opacity={0.75}
          />
        </mesh>
      </Float>

      {/* Ambient glowing rings */}
      <mesh position={[2.8, 0.2, -0.5]} rotation={[1.2, 0.3, 0]}>
        <torusGeometry args={[2.8, 0.015, 16, 100]} />
        <meshBasicMaterial color="#0891b2" transparent opacity={0.35} />
      </mesh>
      
      <mesh position={[2.8, 0.2, -1]} rotation={[-0.8, 0.8, 0]}>
        <torusGeometry args={[3.4, 0.012, 16, 100]} />
        <meshBasicMaterial color="#7c3aed" transparent opacity={0.3} />
      </mesh>
    </group>
  );
}

function Starfield({ count = 180 }) {
  const mesh = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 25;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 15;
    }
    return pos;
  }, [count]);

  useFrame((state) => {
    if (!mesh.current) return;
    mesh.current.rotation.y = state.clock.elapsedTime * 0.015;
    mesh.current.rotation.x = state.clock.elapsedTime * 0.008;
  });

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          array={positions}
          count={count}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.035}
        color="#0284c7"
        transparent
        opacity={0.5}
        sizeAttenuation
      />
    </points>
  );
}

export default function HeroScene() {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none opacity-85 md:opacity-95 overflow-hidden">
      <Canvas
        camera={{ position: [0, 0, 7], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.8} />
        <directionalLight position={[10, 10, 5]} intensity={1.8} color="#ffffff" />
        <pointLight position={[5, 3, 3]} intensity={2.5} color="#06b6d4" />
        <pointLight position={[-3, -4, 2]} intensity={2} color="#a855f7" />
        <pointLight position={[0, 5, -2]} intensity={1.5} color="#3b82f6" />

        <Starfield count={160} />
        <InteractiveGroup />
      </Canvas>
    </div>
  );
}
