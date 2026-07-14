import { useRef, useMemo, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

function ParticleSwarm({ count }: { count: number }) {
  const ref = useRef<THREE.Points>(null);
  
  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < count; i++) {
      const x = (Math.random() - 0.5) * 15;
      const y = (Math.random() - 0.5) * 15;
      const z = (Math.random() - 0.5) * 15;
      temp.push(x, y, z);
    }
    return new Float32Array(temp);
  }, [count]);

  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta / 15;
      ref.current.rotation.y -= delta / 20;
    }
  });

  return (
    <Points ref={ref} positions={particles} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#1697F6"
        size={0.03}
        sizeAttenuation={true}
        depthWrite={false}
        opacity={0.3}
      />
    </Points>
  );
}

export default function ThreeBackground() {
  const [isLowEnd, setIsLowEnd] = useState(false);

  useEffect(() => {
    // Detect low-end devices: check for hardware concurrency and mobile touch
    const isMobile = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    const lowCores = (navigator.hardwareConcurrency || 4) <= 2;
    setIsLowEnd(isMobile || lowCores);
  }, []);

  // Skip entire WebGL background on low-end/mobile devices
  if (isLowEnd) return null;

  return (
    <div className="fixed inset-0 z-[-1] pointer-events-none opacity-50 bg-bg-secondary/30">
      <Canvas
        camera={{ position: [0, 0, 5] }}
        dpr={[1, 1.5]}
        frameloop="always"
      >
        <ParticleSwarm count={200} />
      </Canvas>
    </div>
  );
}
