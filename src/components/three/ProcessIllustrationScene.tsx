import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import * as THREE from 'three';

interface ProcessIllustrationSceneProps {
  activeStep: number;
}

export function ProcessIllustrationScene({
  activeStep,
}: ProcessIllustrationSceneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const orbitalRef = useRef<THREE.Mesh>(null);

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const stepFactor = 1 + activeStep * 0.14;

    if (groupRef.current) {
      const targetTiltX = 0.25 + activeStep * 0.08;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetTiltX,
        delta * 4
      );
      groupRef.current.rotation.y += delta * 0.25 * stepFactor;
    }

    if (coreRef.current) {
      const targetScale = activeStep >= 3 ? 1.05 : 0.92;
      coreRef.current.scale.setScalar(
        THREE.MathUtils.lerp(coreRef.current.scale.x, targetScale, delta * 5)
      );
    }

    if (ringRef.current) {
      ringRef.current.rotation.z -= delta * 0.4 * stepFactor;
    }

    if (orbitalRef.current) {
      orbitalRef.current.rotation.x += delta * 0.3;
      orbitalRef.current.rotation.z += delta * 0.25;
    }
  });

  const isDigitalPhase = activeStep <= 2;
  const isQualityPhase = activeStep >= 4;

  return (
    <>
      <hemisphereLight args={['#ffffff', '#e2e8f0', 1.2]} />
      <pointLight position={[-3, 3, 4]} intensity={1.8} color="#00B8FF" />
      <pointLight position={[3, -2, -3]} intensity={1.1} color="#FF7A00" />

      <group ref={groupRef}>
        {/* Central Engineered Core */}
        <mesh ref={coreRef}>
          <icosahedronGeometry args={[0.82, 1]} />
          <meshStandardMaterial
            color={isQualityPhase ? '#FFFFFF' : '#C8D1DC'}
            metalness={0.75}
            roughness={0.22}
            wireframe={isDigitalPhase}
          />
        </mesh>

        {/* Precision Calibrated Ring */}
        <mesh ref={ringRef} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.32, 0.05, 16, 64]} />
          <meshStandardMaterial
            color="#0057FF"
            metalness={0.7}
            roughness={0.24}
          />
        </mesh>

        {/* Secondary Axis Gimbal */}
        <mesh ref={orbitalRef} rotation={[Math.PI / 3, Math.PI / 6, 0]}>
          <torusGeometry args={[1.58, 0.025, 12, 64]} />
          <meshStandardMaterial
            color={activeStep === 6 ? '#22C55E' : '#00B8FF'}
            metalness={0.68}
            roughness={0.25}
          />
        </mesh>
      </group>
    </>
  );
}

export default ProcessIllustrationScene;
