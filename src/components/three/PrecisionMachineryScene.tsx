import { Environment, Lightformer, OrbitControls } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useDeviceCapability } from '@/hooks';

const DESKTOP_PARTICLE_COUNT = 64;
const MOBILE_PARTICLE_COUNT = 24;

function DigitalTelemetryParticles({
  count,
  prefersReducedMotion,
}: {
  count: number;
  prefersReducedMotion: boolean;
}) {
  const pointsRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const coords = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const i3 = i * 3;
      const seed1 = Math.sin(i * 12.9898) * 43758.5453;
      const seed2 = Math.sin(i * 78.233) * 43758.5453;
      const seed3 = Math.sin(i * 39.425) * 43758.5453;
      coords[i3] = ((seed1 - Math.floor(seed1)) - 0.5) * 9.5;
      coords[i3 + 1] = ((seed2 - Math.floor(seed2)) - 0.5) * 5.5;
      coords[i3 + 2] = ((seed3 - Math.floor(seed3)) - 0.5) * 5.5;
    }
    return coords;
  }, [count]);

  useFrame((_, rawDelta) => {
    if (prefersReducedMotion || !pointsRef.current) {
      return;
    }
    const delta = Math.min(rawDelta, 0.05);
    pointsRef.current.rotation.y += delta * 0.03;
    pointsRef.current.rotation.x += delta * 0.01;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.036}
        color="#0057FF"
        transparent
        opacity={0.45}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

function ArticulatedRoboticArm({
  prefersReducedMotion,
}: {
  prefersReducedMotion: boolean;
}) {
  const shoulderRef = useRef<THREE.Group>(null);
  const elbowRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (prefersReducedMotion) {
      return;
    }
    const t = state.clock.elapsedTime;
    if (shoulderRef.current) {
      shoulderRef.current.rotation.z = 0.28 + Math.sin(t * 0.7) * 0.14;
      shoulderRef.current.rotation.y = -0.35 + Math.cos(t * 0.45) * 0.22;
    }
    if (elbowRef.current) {
      elbowRef.current.rotation.z = -0.65 + Math.sin(t * 0.9 + 1.0) * 0.18;
    }
  });

  return (
    <group position={[-1.45, -0.85, -0.5]}>
      {/* Pedestal Base */}
      <mesh position={[0, 0.15, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.38, 0.46, 0.3, 24]} />
        <meshStandardMaterial color="#C8D1DC" metalness={0.75} roughness={0.28} />
      </mesh>

      {/* Shoulder Joint */}
      <group ref={shoulderRef} position={[0, 0.34, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.18, 0.18, 0.28, 20]} />
          <meshStandardMaterial color="#0057FF" metalness={0.65} roughness={0.24} />
        </mesh>

        {/* Lower Arm */}
        <mesh position={[0, 0.58, 0]}>
          <boxGeometry args={[0.16, 1.05, 0.18]} />
          <meshStandardMaterial color="#FFFFFF" metalness={0.35} roughness={0.25} />
        </mesh>

        {/* Elbow Joint */}
        <group ref={elbowRef} position={[0, 1.1, 0]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.14, 0.14, 0.24, 20]} />
            <meshStandardMaterial color="#FF7A00" metalness={0.6} roughness={0.24} />
          </mesh>

          {/* Upper Arm */}
          <mesh position={[0.42, 0.22, 0]} rotation={[0, 0, -Math.PI / 3]}>
            <boxGeometry args={[0.12, 0.85, 0.14]} />
            <meshStandardMaterial color="#E2E8F0" metalness={0.7} roughness={0.22} />
          </mesh>

          {/* Laser Inspection Head */}
          <mesh position={[0.78, 0.42, 0]} rotation={[0, 0, -Math.PI / 2]}>
            <cylinderGeometry args={[0.06, 0.1, 0.22, 16]} />
            <meshStandardMaterial
              color="#00B8FF"
              metalness={0.65}
              roughness={0.22}
              emissive="#0057FF"
              emissiveIntensity={0.25}
            />
          </mesh>
        </group>
      </group>
    </group>
  );
}

function FiveAxisSpindleAssembly({
  segments,
  prefersReducedMotion,
}: {
  segments: number;
  prefersReducedMotion: boolean;
}) {
  const assemblyRef = useRef<THREE.Group>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);
  const innerRotorRef = useRef<THREE.Group>(null);

  const toothAngles = useMemo(
    () => Array.from({ length: 12 }, (_, idx) => (idx / 12) * Math.PI * 2),
    []
  );

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    if (!prefersReducedMotion) {
      if (assemblyRef.current) {
        assemblyRef.current.rotation.y += delta * 0.22;
        assemblyRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.85) * 0.07;
      }
      if (outerRingRef.current) {
        outerRingRef.current.rotation.z -= delta * 0.35;
      }
      if (innerRotorRef.current) {
        innerRotorRef.current.rotation.z += delta * 0.55;
      }
    }
  });

  return (
    <group position={[0.75, 0.05, 0.2]}>
      <group ref={assemblyRef} rotation={[0.32, -0.45, 0.12]}>
        {/* Main Precision Turbine Core */}
        <mesh castShadow receiveShadow>
          <cylinderGeometry args={[0.74, 0.74, 0.44, segments]} />
          <meshStandardMaterial color="#E2E8F0" metalness={0.82} roughness={0.18} />
        </mesh>

        {/* Royal Blue Anodized Collar */}
        <mesh position={[0, 0.3, 0]}>
          <cylinderGeometry args={[0.54, 0.6, 0.18, segments]} />
          <meshStandardMaterial
            color="#0057FF"
            metalness={0.7}
            roughness={0.22}
          />
        </mesh>

        {/* High-RPM Spindle Shaft */}
        <mesh position={[0, 0.66, 0]}>
          <cylinderGeometry args={[0.22, 0.26, 0.58, Math.max(20, segments / 2)]} />
          <meshStandardMaterial color="#C8D1DC" metalness={0.88} roughness={0.15} />
        </mesh>

        {/* Precision Orange Sensor Ring */}
        <mesh position={[0, 0.44, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.42, 0.025, 12, segments]} />
          <meshStandardMaterial
            color="#FF7A00"
            metalness={0.65}
            roughness={0.22}
          />
        </mesh>

        {/* Brushed Steel Bearing Housing */}
        <mesh position={[0, -0.35, 0]}>
          <cylinderGeometry args={[0.9, 0.98, 0.24, segments]} />
          <meshStandardMaterial color="#334155" metalness={0.78} roughness={0.28} />
        </mesh>

        {/* Outer Calibrated Sky-Blue Gimbal Ring */}
        <mesh ref={outerRingRef} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.42, 0.048, 16, segments]} />
          <meshStandardMaterial
            color="#00B8FF"
            metalness={0.68}
            roughness={0.22}
          />
        </mesh>

        {/* Machined Gear Teeth */}
        <group ref={innerRotorRef}>
          {toothAngles.map((angle) => (
            <mesh
              key={angle}
              position={[Math.cos(angle) * 1.14, 0, Math.sin(angle) * 1.14]}
              rotation={[0, -angle, 0]}
            >
              <boxGeometry args={[0.22, 0.26, 0.14]} />
              <meshStandardMaterial color="#f1f5f9" metalness={0.9} roughness={0.18} />
            </mesh>
          ))}
        </group>
      </group>
    </group>
  );
}

function CncGantryBridge({
  prefersReducedMotion,
}: {
  prefersReducedMotion: boolean;
}) {
  const carriageRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (prefersReducedMotion || !carriageRef.current) {
      return;
    }
    const t = state.clock.elapsedTime;
    carriageRef.current.position.x = Math.sin(t * 0.65) * 0.45;
  });

  return (
    <group position={[0.75, -0.85, 0.2]}>
      {/* Left & Right Precision Columns */}
      <mesh position={[-1.35, 0.95, -0.55]} castShadow receiveShadow>
        <boxGeometry args={[0.16, 2.2, 0.2]} />
        <meshStandardMaterial color="#E2E8F0" metalness={0.65} roughness={0.25} />
      </mesh>
      <mesh position={[1.35, 0.95, -0.55]} castShadow receiveShadow>
        <boxGeometry args={[0.16, 2.2, 0.2]} />
        <meshStandardMaterial color="#E2E8F0" metalness={0.65} roughness={0.25} />
      </mesh>

      {/* Overhead Gantry Crossbeam */}
      <mesh position={[0, 2.0, -0.55]} castShadow>
        <boxGeometry args={[2.9, 0.18, 0.24]} />
        <meshStandardMaterial color="#C8D1DC" metalness={0.78} roughness={0.2} />
      </mesh>

      {/* Moving Z-Axis Carriage */}
      <group ref={carriageRef} position={[0, 1.92, -0.36]}>
        <mesh castShadow>
          <boxGeometry args={[0.34, 0.34, 0.24]} />
          <meshStandardMaterial color="#0057FF" metalness={0.7} roughness={0.24} />
        </mesh>
        <mesh position={[0, -0.28, 0]}>
          <cylinderGeometry args={[0.07, 0.09, 0.32, 16]} />
          <meshStandardMaterial color="#FFFFFF" metalness={0.85} roughness={0.18} />
        </mesh>
      </group>
    </group>
  );
}

function ScrollDepthGroup({
  prefersReducedMotion,
  children,
}: {
  prefersReducedMotion: boolean;
  children: React.ReactNode;
}) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, rawDelta) => {
    if (prefersReducedMotion || !groupRef.current) {
      return;
    }
    const delta = Math.min(rawDelta, 0.05);
    const scrollRatio =
      typeof window !== 'undefined' ? Math.min(window.scrollY / 900, 1) : 0;
    const targetY = -scrollRatio * 0.35;
    groupRef.current.position.y = THREE.MathUtils.lerp(
      groupRef.current.position.y,
      targetY,
      delta * 4
    );
  });

  return <group ref={groupRef}>{children}</group>;
}

export function PrecisionMachineryScene() {
  const { isLowPower, prefersReducedMotion } = useDeviceCapability();
  const particleCount = isLowPower ? MOBILE_PARTICLE_COUNT : DESKTOP_PARTICLE_COUNT;
  const segments = isLowPower ? 24 : 48;

  return (
    <>
      <OrbitControls
        enablePan={false}
        enableZoom
        enableDamping
        dampingFactor={0.05}
        minDistance={3.6}
        maxDistance={7.8}
        minPolarAngle={Math.PI / 5}
        maxPolarAngle={Math.PI / 2.05}
        autoRotate={!prefersReducedMotion}
        autoRotateSpeed={0.55}
      />

      {/* Procedural Studio Environment for Realistic Metallic Reflections */}
      <Environment resolution={128}>
        <Lightformer
          form="rect"
          intensity={2.2}
          position={[0, 5, 2]}
          scale={[10, 4, 1]}
          rotation={[Math.PI / 2, 0, 0]}
          color="#ffffff"
        />
        <Lightformer
          form="rect"
          intensity={1.6}
          position={[-5, 2, 3]}
          scale={[6, 4, 1]}
          rotation={[0, Math.PI / 3, 0]}
          color="#00B8FF"
        />
        <Lightformer
          form="rect"
          intensity={1.2}
          position={[5, 1, -2]}
          scale={[6, 3, 1]}
          rotation={[0, -Math.PI / 2, 0]}
          color="#FF7A00"
        />
      </Environment>

      {/* Bright Studio Three-Point Lighting */}
      <hemisphereLight args={['#ffffff', '#e2e8f0', 1.2]} />
      <directionalLight
        position={[3, 6, 4]}
        intensity={1.35}
        castShadow={!isLowPower}
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <pointLight position={[-4, 4, 4]} intensity={1.8} color="#00B8FF" />
      <pointLight position={[4, 3, 3]} intensity={1.4} color="#ffffff" />

      <ScrollDepthGroup prefersReducedMotion={prefersReducedMotion}>
        {/* Clean Bright Blueprint Floor Grid & Shadow Receiver */}
        <mesh
          rotation={[-Math.PI / 2, 0, 0]}
          position={[0, -1.16, 0]}
          receiveShadow
        >
          <circleGeometry args={[6, 48]} />
          <meshStandardMaterial color="#F5F7FA" roughness={0.82} metalness={0.08} />
        </mesh>
        <gridHelper
          args={[14, 28, '#0057FF', '#C8D1DC']}
          position={[0, -1.15, 0]}
        />

        <CncGantryBridge prefersReducedMotion={prefersReducedMotion} />
        <ArticulatedRoboticArm prefersReducedMotion={prefersReducedMotion} />
        <FiveAxisSpindleAssembly
          segments={segments}
          prefersReducedMotion={prefersReducedMotion}
        />
        <DigitalTelemetryParticles
          count={particleCount}
          prefersReducedMotion={prefersReducedMotion}
        />
      </ScrollDepthGroup>
    </>
  );
}

export default PrecisionMachineryScene;
