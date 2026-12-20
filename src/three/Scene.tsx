import { Suspense, useEffect, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useLowPower } from '@/hooks/useDeviceCapabilities';
import { HeroBlob, Orbiters, ParticleField } from './SceneObjects';

function CameraRig() {
  const { camera, pointer } = useThree();
  useFrame(() => {
    camera.position.x += (pointer.x * 0.6 - camera.position.x) * 0.04;
    camera.position.y += (pointer.y * 0.4 - camera.position.y) * 0.04;
    camera.lookAt(0, 0, 0);
  });
  return null;
}

interface Props {
  className?: string;
  variant?: 'hero' | 'background' | 'tunnel';
}

/**
 * Lazy 3D canvas with a graceful static gradient fallback on
 * low-power devices / prefers-reduced-motion.
 */
export default function Scene({ className = '', variant = 'hero' }: Props) {
  const lowPower = useLowPower();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const id = window.setTimeout(() => setReady(true), 50);
    return () => window.clearTimeout(id);
  }, []);

  if (lowPower) {
    return (
      <div className={className} aria-hidden>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(124,58,237,0.35),rgba(7,5,15,0)_65%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_30%,rgba(232,121,249,0.15),rgba(7,5,15,0)_55%)]" />
      </div>
    );
  }

  if (!ready) return <div className={className} aria-hidden />;

  return (
    <div className={className} aria-hidden>
      <Canvas
        dpr={[1, 1.6]}
        camera={{ position: [0, 0, 5.5], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        className="!absolute inset-0"
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.35} />
          <pointLight position={[4, 4, 4]} intensity={40} color="#A855F7" />
          <pointLight position={[-4, -2, 2]} intensity={25} color="#E879F9" />
          <spotLight position={[0, 6, 6]} intensity={60} color="#C4B5FD" angle={0.5} />

          {variant === 'hero' && (
            <>
              <CameraRig />
              <HeroBlob />
              <Orbiters />
              <ParticleField count={350} spread={14} />
              <LazyEffects />
            </>
          )}

          {variant === 'background' && (
            <>
              <CameraRig />
              <ParticleField count={900} spread={26} />
            </>
          )}

          {variant === 'tunnel' && (
            <>
              <CameraRig />
              <ParticleField count={1400} spread={5} />
              <Orbiters />
            </>
          )}
        </Suspense>
      </Canvas>
    </div>
  );
}

function LazyEffects() {
  const [Composer, setComposer] = useState<null | React.ComponentType<{ children: React.ReactNode }>>(null);
  const [Bloom, setBloom] = useState<null | React.ComponentType<{ intensity?: number; luminanceThreshold?: number; mipmapBlur?: boolean }>>(null);

  useEffect(() => {
    let mounted = true;
    Promise.all([
      import('@react-three/postprocessing').then((m) => ({
        Composer: m.EffectComposer,
        Bloom: m.Bloom,
      })),
    ]).then(([{ Composer: C, Bloom: B }]) => {
      if (!mounted) return;
      setComposer(C as unknown as React.ComponentType<{ children: React.ReactNode }>);
      setBloom(B as unknown as React.ComponentType<{ intensity?: number; luminanceThreshold?: number; mipmapBlur?: boolean }>);
    });
    return () => {
      mounted = false;
    };
  }, []);

  if (!Composer || !Bloom) return null;
  return (
    <Composer>
      <Bloom intensity={0.6} luminanceThreshold={0.55} mipmapBlur />
    </Composer>
  );
}
