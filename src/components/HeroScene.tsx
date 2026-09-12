import { useRef, useState, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

// Individual Organic Water Droplet Component
function WaterDroplet({
  position,
  radius = 0.4,
  distort = 0.35,
  speed = 3,
  color = '#0284c7',
  emissive = '#06b6d4',
  floatSpeed = 2.5,
  floatIntensity = 1.2,
  parentHovered = false,
}: {
  position: [number, number, number];
  radius?: number;
  distort?: number;
  speed?: number;
  color?: string;
  emissive?: string;
  floatSpeed?: number;
  floatIntensity?: number;
  parentHovered?: boolean;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<any>(null);
  const [isHovered, setIsHovered] = useState(false);

  useFrame((state, delta) => {
    if (!meshRef.current || !materialRef.current) return;
    
    // Morph distortion rate dynamically when hovered
    const activeHover = isHovered || parentHovered;
    const targetDistort = activeHover ? distort * 2.1 : distort;
    const targetSpeed = activeHover ? speed * 2.2 : speed;

    materialRef.current.distort = THREE.MathUtils.damp(
      materialRef.current.distort,
      targetDistort,
      4,
      delta
    );
    materialRef.current.speed = THREE.MathUtils.damp(
      materialRef.current.speed,
      targetSpeed,
      4,
      delta
    );

    // Elastic squash & stretch on hover
    const targetScale = activeHover ? 1.22 : 1.0;
    meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), delta * 5);
  });

  return (
    <Float speed={floatSpeed} rotationIntensity={0.6} floatIntensity={floatIntensity}>
      <mesh
        ref={meshRef}
        position={position}
        onPointerOver={(e) => {
          e.stopPropagation();
          setIsHovered(true);
        }}
        onPointerOut={() => setIsHovered(false)}
      >
        <sphereGeometry args={[radius, 48, 48]} />
        <MeshDistortMaterial
          ref={materialRef}
          color={color}
          emissive={emissive}
          emissiveIntensity={isHovered ? 0.9 : 0.45}
          roughness={0.03}
          metalness={0.1}
          clearcoat={1.0}
          clearcoatRoughness={0.05}
          distort={distort}
          speed={speed}
          transparent
          opacity={0.88}
        />
      </mesh>
    </Float>
  );
}

// Fluid Water Ripple Wave
function WaterRipple({
  radius,
  speed = 0.5,
  isHovered,
}: {
  radius: number;
  speed?: number;
  isHovered: boolean;
}) {
  const rippleRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!rippleRef.current) return;
    const t = state.clock.elapsedTime * (isHovered ? 1.8 : 1.0);
    const scale = 1 + ((t * speed) % 1.5);
    rippleRef.current.scale.set(scale, scale, 1);
    
    // Fade opacity as it expands
    const material = rippleRef.current.material as THREE.MeshBasicMaterial;
    if (material) {
      material.opacity = Math.max(0, 0.4 - (scale - 1) * 0.28);
    }
  });

  return (
    <mesh ref={rippleRef} rotation={[-Math.PI / 2.5, 0.3, 0]} position={[0, -0.2, -0.3]}>
      <torusGeometry args={[radius, 0.012, 16, 90]} />
      <meshBasicMaterial color="#38bdf8" transparent opacity={0.35} />
    </mesh>
  );
}

// Master Interactive Liquid Water Core
function LiquidWaterScene() {
  const masterGroup = useRef<THREE.Group>(null);
  const mainDropMaterialRef = useRef<any>(null);
  const mainDropMeshRef = useRef<THREE.Mesh>(null);
  const [isHovered, setIsHovered] = useState(false);
  const { mouse } = useThree();

  useFrame((state, delta) => {
    if (!masterGroup.current) return;

    // Fluid parallax tracking - feels like floating liquid in zero-gravity
    const targetRotX = mouse.y * 0.45;
    const targetRotY = mouse.x * 0.55;
    masterGroup.current.rotation.x = THREE.MathUtils.damp(masterGroup.current.rotation.x, targetRotX, 2.2, delta);
    masterGroup.current.rotation.y = THREE.MathUtils.damp(masterGroup.current.rotation.y, targetRotY, 2.2, delta);

    // Dynamic morphing & ripple acceleration on the main droplet
    if (mainDropMaterialRef.current && mainDropMeshRef.current) {
      const targetDistort = isHovered ? 0.72 : 0.42;
      const targetSpeed = isHovered ? 5.6 : 2.6;
      const targetScale = isHovered ? 1.14 : 1.0;

      mainDropMaterialRef.current.distort = THREE.MathUtils.damp(
        mainDropMaterialRef.current.distort,
        targetDistort,
        3.5,
        delta
      );
      mainDropMaterialRef.current.speed = THREE.MathUtils.damp(
        mainDropMaterialRef.current.speed,
        targetSpeed,
        3.5,
        delta
      );

      mainDropMeshRef.current.scale.lerp(
        new THREE.Vector3(targetScale, targetScale, targetScale),
        delta * 4
      );
    }
  });

  return (
    <group
      ref={masterGroup}
      position={[2.4, 0.1, 0]}
      onPointerOver={(e) => {
        e.stopPropagation();
        setIsHovered(true);
      }}
      onPointerOut={() => setIsHovered(false)}
    >
      <Float speed={2.0} rotationIntensity={0.5} floatIntensity={0.9}>
        
        {/* --- 1. MAIN MASSIVE ORGANIC WATER DROPLET --- */}
        <mesh ref={mainDropMeshRef} position={[0, 0, 0]}>
          <sphereGeometry args={[1.5, 64, 64]} />
          <MeshDistortMaterial
            ref={mainDropMaterialRef}
            color="#0284c7"
            emissive="#0891b2"
            emissiveIntensity={isHovered ? 0.75 : 0.35}
            roughness={0.02}
            metalness={0.08}
            clearcoat={1.0}
            clearcoatRoughness={0.04}
            distort={0.42}
            speed={2.6}
            transparent
            opacity={0.88}
          />
        </mesh>

        {/* Inner Glowing Caustic Refraction Core */}
        <mesh position={[0, 0, 0]}>
          <sphereGeometry args={[0.75, 32, 32]} />
          <meshStandardMaterial
            color="#38bdf8"
            emissive="#06b6d4"
            emissiveIntensity={isHovered ? 2.5 : 1.4}
            roughness={0.1}
            metalness={0.4}
            transparent
            opacity={0.65}
          />
        </mesh>

        {/* --- 2. SURROUNDING FLOATING DEW DROPLETS & LIQUID BEADS --- */}
        {/* Droplet 1: Top Right */}
        <WaterDroplet
          position={[1.8, 1.4, -0.4]}
          radius={0.48}
          distort={0.45}
          speed={3.2}
          color="#0284c7"
          emissive="#38bdf8"
          floatSpeed={3.0}
          parentHovered={isHovered}
        />

        {/* Droplet 2: Left Splash */}
        <WaterDroplet
          position={[-1.7, 0.8, 0.6]}
          radius={0.38}
          distort={0.5}
          speed={2.8}
          color="#0369a1"
          emissive="#06b6d4"
          floatSpeed={2.8}
          parentHovered={isHovered}
        />

        {/* Droplet 3: Bottom Right Bead */}
        <WaterDroplet
          position={[1.5, -1.5, 0.5]}
          radius={0.42}
          distort={0.4}
          speed={3.0}
          color="#0284c7"
          emissive="#0ea5e9"
          floatSpeed={2.6}
          parentHovered={isHovered}
        />

        {/* Droplet 4: Bottom Left Dew */}
        <WaterDroplet
          position={[-1.4, -1.3, -0.7]}
          radius={0.34}
          distort={0.48}
          speed={3.4}
          color="#0284c7"
          emissive="#38bdf8"
          floatSpeed={3.2}
          parentHovered={isHovered}
        />

        {/* Droplet 5: Orbiting Micro-bead 1 */}
        <WaterDroplet
          position={[2.4, -0.3, -1.0]}
          radius={0.25}
          distort={0.55}
          speed={4.0}
          color="#38bdf8"
          emissive="#7dd3fc"
          floatSpeed={4.0}
          parentHovered={isHovered}
        />

        {/* Droplet 6: Orbiting Micro-bead 2 */}
        <WaterDroplet
          position={[-2.2, -0.4, 0.9]}
          radius={0.22}
          distort={0.6}
          speed={3.8}
          color="#38bdf8"
          emissive="#7dd3fc"
          floatSpeed={3.8}
          parentHovered={isHovered}
        />

        {/* --- 3. LIQUID POND RIPPLE WAVES --- */}
        <WaterRipple radius={2.2} speed={0.4} isHovered={isHovered} />
        <WaterRipple radius={2.9} speed={0.35} isHovered={isHovered} />

        {/* --- 4. GLISTENING WATER CAUSTICS & DEW SPARKLES --- */}
        <Sparkles
          count={isHovered ? 80 : 45}
          scale={5.5}
          size={isHovered ? 3.8 : 2.2}
          speed={isHovered ? 1.6 : 0.8}
          color="#38bdf8"
          opacity={0.75}
        />
        <Sparkles
          count={isHovered ? 50 : 30}
          scale={6.5}
          size={isHovered ? 3.0 : 1.8}
          speed={isHovered ? 1.2 : 0.6}
          color="#ffffff"
          opacity={0.8}
        />
      </Float>
    </group>
  );
}

// Background Liquid Droplet Mist Field
function AquaMistField({ count = 130 }) {
  const mesh = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 26;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 16;
    }
    return pos;
  }, [count]);

  useFrame((state) => {
    if (!mesh.current) return;
    mesh.current.rotation.y = state.clock.elapsedTime * 0.009;
    mesh.current.rotation.x = state.clock.elapsedTime * 0.005;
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
        color="#38bdf8"
        transparent
        opacity={0.4}
        sizeAttenuation
      />
    </points>
  );
}

export default function HeroScene() {
  return (
    <div className="absolute inset-0 z-0 pointer-events-auto opacity-90 md:opacity-100 overflow-hidden">
      <Canvas
        camera={{ position: [0, 0, 7.2], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.9} />
        <directionalLight position={[10, 10, 5]} intensity={2.4} color="#ffffff" />
        <directionalLight position={[-10, -10, -5]} intensity={1.5} color="#38bdf8" />
        <pointLight position={[3, 3, 3]} intensity={3.5} color="#06b6d4" />
        <pointLight position={[-4, -3, 2]} intensity={2.5} color="#0284c7" />
        <pointLight position={[0, 4, -2]} intensity={2.0} color="#38bdf8" />

        <AquaMistField count={120} />
        <LiquidWaterScene />
      </Canvas>
    </div>
  );
}


