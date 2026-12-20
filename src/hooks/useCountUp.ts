import { useEffect, useRef, useState, useCallback } from 'react';

export function useCountUp(target: number, duration = 1800, start = false) {
  const [value, setValue] = useState(0);
  const raf = useRef<number>(0);

  useEffect(() => {
    if (!start) return;
    const t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(Math.round(target * eased * 10) / 10);
      if (p < 1) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [target, duration, start]);

  return value;
}

const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ!@#$%&*';

export function useTextScramble(text: string, play: boolean) {
  const [output, setOutput] = useState(text);
  const frame = useRef(0);

  useEffect(() => {
    if (!play) {
      setOutput(text);
      return;
    }
    let raf: number;
    const animate = () => {
      frame.current++;
      const reveal = Math.floor(frame.current / 2);
      const next = text
        .split('')
        .map((ch, i) => {
          if (i < reveal || ch === ' ') return ch;
          return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
        })
        .join('');
      setOutput(next);
      if (reveal < text.length) raf = requestAnimationFrame(animate);
      else setOutput(text);
    };
    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, [text, play]);

  return output;
}
