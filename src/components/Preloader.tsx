import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const LETTERS = 'INFIX'.split('');

export default function Preloader({ onDone }: { onDone: () => void }) {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    let p = 0;
    const id = window.setInterval(() => {
      p += Math.random() * 14 + 6;
      if (p >= 100) {
        p = 100;
        window.clearInterval(id);
        window.setTimeout(() => setExiting(true), 350);
        window.setTimeout(onDone, 1350);
      }
      setProgress(Math.floor(p));
    }, 130);
    return () => window.clearInterval(id);
  }, [onDone]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-midnight"
      initial={false}
      animate={exiting ? { clipPath: 'inset(0 0 100% 0)' } : { clipPath: 'inset(0 0 0% 0)' }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(124,58,237,0.25),rgba(7,5,15,0)_60%)]" />
      <div className="relative text-center">
        <div className="flex items-end justify-center gap-[0.06em] font-display text-6xl font-bold tracking-tight text-white sm:text-8xl">
          {LETTERS.map((ch, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 40, filter: 'blur(12px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ delay: 0.15 + i * 0.12, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              {ch}
            </motion.span>
          ))}
        </div>
        <div className="mx-auto mt-8 h-px w-48 overflow-hidden bg-white/10">
          <motion.div
            className="h-full bg-gradient-to-r from-violet-electric via-violet-neon to-magenta"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="mt-3 font-display text-sm tracking-[0.3em] text-ink-dim">
          {String(progress).padStart(3, '0')}%
        </div>
      </div>
    </motion.div>
  );
}
