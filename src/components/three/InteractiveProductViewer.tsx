import { Environment, Lightformer, OrbitControls } from '@react-three/drei';
import { Canvas, useFrame } from '@react-three/fiber';
import { Rotate3d, X } from 'lucide-react';
import { Suspense, useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { ErrorBoundary } from '@/components/common';
import { Badge } from '@/components/ui';
import { useDeviceCapability } from '@/hooks';
import type { ProductItem } from '@/types';

function ProductGeometryMesh({
  sku,
  prefersReducedMotion,
}: {
  sku: string;
  prefersReducedMotion: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const blades = useMemo(
    () => Array.from({ length: 12 }, (_, idx) => (idx / 12) * Math.PI * 2),
    []
  );

  useFrame((state) => {
    if (prefersReducedMotion || !groupRef.current) {
      return;
    }
    groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 1.2) * 0.06;
  });

  const isManifold = sku.includes('HYD');
  const isStator = sku.includes('EVS');
  const isValve = sku.includes('CRV');
  const isActuator = sku.includes('ACT');

  return (
    <group ref={groupRef}>
      {isManifold ? (
        <group>
          <mesh castShadow receiveShadow>
            <boxGeometry args={[1.6, 0.95, 1.05]} />
            <meshStandardMaterial color="#E2E8F0" metalness={0.85} roughness={0.2} />
          </mesh>
          {[-0.48, 0, 0.48].map((xPos) => (
            <mesh key={xPos} position={[xPos, 0, 0.56]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.18, 0.18, 0.16, 24]} />
              <meshStandardMaterial color="#0057FF" metalness={0.75} roughness={0.22} />
            </mesh>
          ))}
        </group>
      ) : isStator ? (
        <group rotation={[Math.PI / 6, 0, 0]}>
          <mesh castShadow receiveShadow>
            <cylinderGeometry args={[1.15, 1.15, 0.95, 48, 1, true]} />
            <meshStandardMaterial
              color="#CBD5E1"
              metalness={0.88}
              roughness={0.18}
              side={THREE.DoubleSide}
            />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[1.18, 0.08, 16, 48]} />
            <meshStandardMaterial color="#0057FF" metalness={0.75} roughness={0.22} />
          </mesh>
          <mesh position={[0, -0.35, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[1.18, 0.05, 16, 48]} />
            <meshStandardMaterial color="#00B8FF" metalness={0.72} roughness={0.22} />
          </mesh>
        </group>
      ) : isValve ? (
        <group>
          <mesh rotation={[0, 0, Math.PI / 2]} castShadow receiveShadow>
            <cylinderGeometry args={[0.45, 0.45, 1.9, 32]} />
            <meshStandardMaterial color="#E2E8F0" metalness={0.9} roughness={0.15} />
          </mesh>
          <mesh position={[0, 0.55, 0]} castShadow>
            <cylinderGeometry args={[0.32, 0.36, 0.85, 32]} />
            <meshStandardMaterial color="#0057FF" metalness={0.75} roughness={0.22} />
          </mesh>
          <mesh position={[0, 1.05, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.48, 0.06, 16, 36]} />
            <meshStandardMaterial color="#FF7A00" metalness={0.68} roughness={0.24} />
          </mesh>
        </group>
      ) : isActuator ? (
        <group>
          <mesh castShadow receiveShadow>
            <cylinderGeometry args={[0.92, 0.92, 0.52, 6]} />
            <meshStandardMaterial color="#CBD5E1" metalness={0.86} roughness={0.18} />
          </mesh>
          <mesh position={[0, 0.4, 0]}>
            <cylinderGeometry args={[0.36, 0.42, 0.5, 32]} />
            <meshStandardMaterial color="#0057FF" metalness={0.75} roughness={0.22} />
          </mesh>
        </group>
      ) : (
        <group rotation={[0.3, 0, 0]}>
          <mesh castShadow receiveShadow>
            <cylinderGeometry args={[0.72, 0.78, 0.48, 48]} />
            <meshStandardMaterial color="#E2E8F0" metalness={0.9} roughness={0.16} />
          </mesh>
          <mesh position={[0, 0.32, 0]}>
            <cylinderGeometry args={[0.45, 0.52, 0.2, 48]} />
            <meshStandardMaterial color="#0057FF" metalness={0.75} roughness={0.22} />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[1.22, 0.05, 16, 48]} />
            <meshStandardMaterial color="#00B8FF" metalness={0.75} roughness={0.22} />
          </mesh>
          {blades.map((angle) => (
            <mesh
              key={angle}
              position={[Math.cos(angle) * 0.98, 0, Math.sin(angle) * 0.98]}
              rotation={[0, -angle, 0]}
            >
              <boxGeometry args={[0.24, 0.34, 0.08]} />
              <meshStandardMaterial color="#FFFFFF" metalness={0.88} roughness={0.18} />
            </mesh>
          ))}
        </group>
      )}
    </group>
  );
}

interface InteractiveProductViewerProps {
  product: ProductItem;
  onClose: () => void;
}

export function InteractiveProductViewer({
  product,
  onClose,
}: InteractiveProductViewerProps) {
  const { dpr, isLowPower, prefersReducedMotion } = useDeviceCapability();

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Interactive 3D view of ${product.name}`}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-md sm:p-6"
    >
      <div
        onClick={(event) => {
          event.stopPropagation();
        }}
        className="w-full max-w-4xl overflow-hidden rounded-3xl border border-border-subtle bg-white shadow-precision-lg"
      >
        <div className="flex items-center justify-between gap-4 border-b border-border-subtle px-5 py-4 sm:px-6">
          <div className="flex flex-wrap items-center gap-3">
            <Badge variant="brand" className="font-mono text-[11px]">
              {product.sku}
            </Badge>
            <h3 className="font-display text-base font-bold text-text-primary sm:text-lg">
              {product.name} — Interactive 3D CAD
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close 3D viewer"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border-subtle bg-surface-secondary text-text-secondary transition-colors hover:border-brand-500 hover:text-brand-500"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="relative h-[360px] w-full bg-surface-secondary sm:h-[460px]">
          <ErrorBoundary
            fallback={
              <div className="flex h-full w-full items-center justify-center text-sm text-text-muted">
                3D CAD Preview Unavailable
              </div>
            }
          >
            <Canvas
              shadows={!isLowPower}
              dpr={dpr}
              camera={{ position: [0, 1.4, 4.2], fov: 42 }}
              gl={{ antialias: !isLowPower, alpha: true }}
            >
              <Environment resolution={128}>
                <Lightformer
                  form="rect"
                  intensity={2}
                  position={[0, 5, 2]}
                  scale={[8, 4, 1]}
                  rotation={[Math.PI / 2, 0, 0]}
                  color="#ffffff"
                />
                <Lightformer
                  form="rect"
                  intensity={1.4}
                  position={[-4, 2, 3]}
                  scale={[5, 3, 1]}
                  rotation={[0, Math.PI / 3, 0]}
                  color="#00B8FF"
                />
              </Environment>
              <hemisphereLight args={['#ffffff', '#e2e8f0', 1.2]} />
              <directionalLight position={[4, 6, 4]} intensity={1.4} castShadow={!isLowPower} />
              <pointLight position={[-4, 2, -3]} intensity={1.2} color="#00B8FF" />
              <Suspense fallback={null}>
                <ProductGeometryMesh
                  sku={product.sku}
                  prefersReducedMotion={prefersReducedMotion}
                />
                <mesh
                  rotation={[-Math.PI / 2, 0, 0]}
                  position={[0, -1.1, 0]}
                  receiveShadow
                >
                  <circleGeometry args={[3.5, 48]} />
                  <meshStandardMaterial color="#F5F7FA" roughness={0.85} />
                </mesh>
                <gridHelper args={[7, 14, '#0057FF', '#C8D1DC']} position={[0, -1.09, 0]} />
              </Suspense>
              <OrbitControls
                enablePan={false}
                enableZoom
                enableDamping
                dampingFactor={0.06}
                minDistance={2.4}
                maxDistance={6.5}
                autoRotate={!prefersReducedMotion}
                autoRotateSpeed={1.2}
              />
            </Canvas>
          </ErrorBoundary>

          <div className="glass-surface pointer-events-none absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full border border-border-subtle px-3.5 py-1.5 shadow-precision-sm">
            <Rotate3d className="h-4 w-4 text-brand-500" aria-hidden="true" />
            <span className="font-mono text-[11px] font-medium text-text-secondary">
              Drag to Rotate &middot; Scroll / Pinch to Zoom
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default InteractiveProductViewer;
