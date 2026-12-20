import { useEffect, useState } from 'react';
import { useScrollProgress } from '@/hooks/useScrollHelpers';

export default function ScrollProgress() {
  const progress = useScrollProgress();
  return (
    <div
      className="fixed inset-x-0 top-0 z-[88] h-[3px] origin-left bg-gradient-to-r from-violet-electric via-violet-neon to-magenta"
      style={{ transform: `scaleX(${progress})` }}
      aria-hidden
    />
  );
}
