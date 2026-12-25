import { useGLTF } from '@react-three/drei';
import type { ThreeElements } from '@react-three/fiber';

type GltfModelProps = ThreeElements['group'] & {
  url: string;
};

export function GltfModel({ url, ...props }: GltfModelProps) {
  const { scene } = useGLTF(url);
  return (
    <group {...props}>
      <primitive object={scene} />
    </group>
  );
}
