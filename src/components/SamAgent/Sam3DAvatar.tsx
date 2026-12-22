import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { SamStatus } from './samTypes';

interface Sam3DModelProps {
  status: SamStatus;
  isHovered: boolean;
}

function Sam3DCharacter({ status, isHovered }: Sam3DModelProps) {
  const groupRef = useRef<THREE.Group>(null);
  const wavingArmRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);
  const eyeLeftRef = useRef<THREE.Mesh>(null);
  const eyeRightRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;

    // 1. Natural breathing / floating bob
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(t * 2.5) * 0.08;
      // Slight gentle rotation
      groupRef.current.rotation.y = THREE.MathUtils.damp(
        groupRef.current.rotation.y,
        Math.sin(t * 1.2) * 0.2 + (isHovered ? 0.3 : 0),
        3,
        delta
      );
    }

    // 2. Continuous Friendly Waving Arm Motion ("Hiii!")
    if (wavingArmRef.current) {
      const waveSpeed = status === 'thinking' ? 1.5 : isHovered ? 8 : 4.5;
      const waveAngle = Math.sin(t * waveSpeed) * 0.55 - 0.4;
      wavingArmRef.current.rotation.z = waveAngle;
      wavingArmRef.current.rotation.x = Math.cos(t * waveSpeed * 0.8) * 0.25;
    }

    // 3. Head Tilts & Reactions
    if (headRef.current) {
      if (status === 'thinking') {
        headRef.current.rotation.z = THREE.MathUtils.damp(headRef.current.rotation.z, 0.2, 4, delta);
        headRef.current.rotation.x = THREE.MathUtils.damp(headRef.current.rotation.x, -0.15, 4, delta);
      } else {
        headRef.current.rotation.z = THREE.MathUtils.damp(
          headRef.current.rotation.z,
          Math.sin(t * 1.5) * 0.1,
          3,
          delta
        );
        headRef.current.rotation.x = THREE.MathUtils.damp(headRef.current.rotation.x, 0, 3, delta);
      }
    }

    // 4. Blinking Eyes Animation
    const blinkCycle = Math.sin(t * 1.8);
    const isBlinking = blinkCycle > 0.96;
    if (eyeLeftRef.current && eyeRightRef.current) {
      const targetScaleY = isBlinking ? 0.1 : 1;
      eyeLeftRef.current.scale.y = THREE.MathUtils.damp(eyeLeftRef.current.scale.y, targetScaleY, 20, delta);
      eyeRightRef.current.scale.y = THREE.MathUtils.damp(eyeRightRef.current.scale.y, targetScaleY, 20, delta);
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.1, 0]} scale={1.15}>
      {/* --- HEAD GROUP --- */}
      <group ref={headRef} position={[0, 0.62, 0]}>
        {/* Main Cute Rounded Helmet */}
        <mesh position={[0, 0, 0]}>
          <sphereGeometry args={[0.55, 32, 32]} />
          <meshStandardMaterial
            color="#0f172a"
            metalness={0.85}
            roughness={0.15}
            emissive="#0284c7"
            emissiveIntensity={0.25}
          />
        </mesh>

        {/* Visor Screen (Glossy Dark Glass) */}
        <mesh position={[0, -0.02, 0.32]}>
          <boxGeometry args={[0.65, 0.38, 0.28]} />
          <meshStandardMaterial
            color="#020617"
            metalness={0.9}
            roughness={0.08}
            emissive="#0891b2"
            emissiveIntensity={0.3}
          />
        </mesh>

        {/* Visor Cyan Light Edge Rim */}
        <mesh position={[0, -0.02, 0.44]}>
          <ringGeometry args={[0.22, 0.24, 32]} />
          <meshBasicMaterial color="#38bdf8" transparent opacity={0.6} />
        </mesh>

        {/* Cute Glowing Visor Eyes (Cyan LEDs) */}
        {/* Left Eye */}
        <mesh ref={eyeLeftRef} position={[-0.14, 0.02, 0.46]}>
          <capsuleGeometry args={[0.04, 0.08, 16, 16]} />
          <meshStandardMaterial
            color="#38bdf8"
            emissive="#06b6d4"
            emissiveIntensity={status === 'thinking' ? 1.5 : 3.5}
            roughness={0.1}
          />
        </mesh>

        {/* Right Eye */}
        <mesh ref={eyeRightRef} position={[0.14, 0.02, 0.46]}>
          <capsuleGeometry args={[0.04, 0.08, 16, 16]} />
          <meshStandardMaterial
            color="#38bdf8"
            emissive="#06b6d4"
            emissiveIntensity={status === 'thinking' ? 1.5 : 3.5}
            roughness={0.1}
          />
        </mesh>

        {/* Top Antenna Stem & Glowing Signal Sphere */}
        <mesh position={[0, 0.62, 0]}>
          <cylinderGeometry args={[0.02, 0.02, 0.2, 16]} />
          <meshStandardMaterial color="#334155" metalness={0.9} />
        </mesh>
        <mesh position={[0, 0.76, 0]}>
          <sphereGeometry args={[0.08, 24, 24]} />
          <meshStandardMaterial
            color="#38bdf8"
            emissive="#06b6d4"
            emissiveIntensity={status === 'thinking' ? 4 : 2.5}
          />
        </mesh>

        {/* Cute Ear Pods (Left & Right) */}
        <mesh position={[-0.56, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.14, 0.14, 0.08, 24]} />
          <meshStandardMaterial color="#0284c7" emissive="#06b6d4" emissiveIntensity={0.6} />
        </mesh>
        <mesh position={[0.56, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.14, 0.14, 0.08, 24]} />
          <meshStandardMaterial color="#0284c7" emissive="#06b6d4" emissiveIntensity={0.6} />
        </mesh>
      </group>

      {/* --- TORSO / BODY --- */}
      <mesh position={[0, -0.05, 0]}>
        <cylinderGeometry args={[0.34, 0.3, 0.55, 32]} />
        <meshStandardMaterial
          color="#0f172a"
          metalness={0.8}
          roughness={0.2}
          emissive="#0891b2"
          emissiveIntensity={0.15}
        />
      </mesh>

      {/* Chest Core Matrix Heart (Luminous Cyan Reactor) */}
      <mesh position={[0, -0.02, 0.28]}>
        <sphereGeometry args={[0.12, 24, 24]} />
        <meshStandardMaterial
          color="#38bdf8"
          emissive="#06b6d4"
          emissiveIntensity={status === 'speaking' ? 4 : 2.5}
        />
      </mesh>

      {/* Left Idle Arm */}
      <group position={[-0.42, 0.08, 0]} rotation={[0, 0, 0.3]}>
        <mesh position={[0, -0.22, 0]}>
          <capsuleGeometry args={[0.07, 0.26, 16, 16]} />
          <meshStandardMaterial color="#1e293b" metalness={0.7} />
        </mesh>
        {/* Hand */}
        <mesh position={[0, -0.4, 0]}>
          <sphereGeometry args={[0.09, 16, 16]} />
          <meshStandardMaterial color="#0284c7" emissive="#06b6d4" emissiveIntensity={0.8} />
        </mesh>
      </group>

      {/* --- RIGHT WAVING ARM ("Hiii!" Motion) --- */}
      <group position={[0.42, 0.08, 0]}>
        <group ref={wavingArmRef} position={[0, 0, 0]}>
          {/* Upper Arm raised up */}
          <mesh position={[0.18, 0.2, 0]} rotation={[0, 0, -0.8]}>
            <capsuleGeometry args={[0.07, 0.26, 16, 16]} />
            <meshStandardMaterial color="#1e293b" metalness={0.7} />
          </mesh>
          {/* Waving Cyber Hand */}
          <mesh position={[0.34, 0.38, 0]}>
            <sphereGeometry args={[0.11, 20, 20]} />
            <meshStandardMaterial
              color="#38bdf8"
              emissive="#06b6d4"
              emissiveIntensity={2.5}
              metalness={0.8}
            />
          </mesh>
        </group>
      </group>

      {/* --- FLOATING GYRO HALO RING UNDERNEATH --- */}
      <mesh position={[0, -0.45, 0]} rotation={[Math.PI / 2.2, 0, 0]}>
        <torusGeometry args={[0.55, 0.015, 16, 64]} />
        <meshStandardMaterial
          color="#06b6d4"
          emissive="#06b6d4"
          emissiveIntensity={2}
          transparent
          opacity={0.8}
        />
      </mesh>

      {/* Ambient Sparkles around Sam */}
      <Sparkles count={25} scale={2} size={2.5} speed={1.2} color="#38bdf8" opacity={0.7} />
    </group>
  );
}

export default function Sam3DAvatar({
  status = 'idle',
  isHovered = false,
  className = 'w-full h-full',
}: {
  status?: SamStatus;
  isHovered?: boolean;
  className?: string;
}) {
  return (
    <div className={`relative pointer-events-none ${className}`}>
      <Canvas
        camera={{ position: [0, 0.2, 2.8], fov: 42 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={1.2} />
        <directionalLight position={[5, 8, 5]} intensity={2.5} color="#ffffff" />
        <pointLight position={[0, 2, 2]} intensity={3.5} color="#38bdf8" />
        <pointLight position={[-2, -1, 1]} intensity={1.8} color="#818cf8" />

        <Float speed={2.5} rotationIntensity={0.2} floatIntensity={0.4}>
          <Sam3DCharacter status={status} isHovered={isHovered} />
        </Float>
      </Canvas>
    </div>
  );
}
