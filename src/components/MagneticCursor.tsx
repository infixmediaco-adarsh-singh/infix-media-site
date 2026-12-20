import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useLowPower } from '@/hooks/useDeviceCapabilities';

export default function MagneticCursor() {
  const lowPower = useLowPower();
  const [label, setLabel] = useState<string | null>(null);
  const [hovering, setHovering] = useState(false);
  const [pressed, setPressed] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 320, damping: 28, mass: 0.6 });
  const ringY = useSpring(y, { stiffness: 320, damping: 28, mass: 0.6 });

  useEffect(() => {
    if (lowPower) return;

    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const target = (e.target as HTMLElement).closest('[data-cursor]');
      if (target) {
        setHovering(true);
        setLabel(target.getAttribute('data-cursor') || null);
      } else {
        const interactive = (e.target as HTMLElement).closest('a, button, input, textarea, select, [role="button"]');
        setHovering(!!interactive);
        setLabel(null);
      }
    };
    const down = () => setPressed(true);
    const up = () => setPressed(false);

    window.addEventListener('mousemove', move, { passive: true });
    window.addEventListener('mousedown', down);
    window.addEventListener('mouseup', up);
    return () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mousedown', down);
      window.removeEventListener('mouseup', up);
    };
  }, [lowPower, x, y]);

  if (lowPower) return null;

  const showLabel = !!label;

  return (
    <>
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[95] hidden md:block"
        style={{ x, y }}
      >
        <motion.div
          className="rounded-full bg-violet-neon"
          animate={{
            width: showLabel ? 0 : hovering ? 10 : 7,
            height: showLabel ? 0 : hovering ? 10 : 7,
            opacity: showLabel ? 0 : 1,
            scale: pressed ? 0.6 : 1,
          }}
          style={{ translateX: '-50%', translateY: '-50%' }}
        />
      </motion.div>
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[94] hidden md:block"
        style={{ x: ringX, y: ringY }}
      >
        <motion.div
          className="flex items-center justify-center rounded-full border"
          animate={{
            width: showLabel ? 76 : hovering ? 52 : 34,
            height: showLabel ? 76 : hovering ? 52 : 34,
            borderColor: showLabel ? 'rgba(168,85,247,0.9)' : 'rgba(168,85,247,0.5)',
            backgroundColor: showLabel ? 'rgba(124,58,237,0.85)' : 'rgba(124,58,237,0)',
            scale: pressed ? 0.85 : 1,
          }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          style={{ translateX: '-50%', translateY: '-50%' }}
        >
          {showLabel && (
            <span className="font-display text-[10px] font-bold tracking-[0.2em] text-white">
              {label}
            </span>
          )}
        </motion.div>
      </motion.div>
    </>
  );
}
