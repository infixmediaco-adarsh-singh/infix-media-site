import { useEffect } from 'react';

/** Triggers a violet particle burst when the user types "infix". */
export default function EasterEgg() {
  useEffect(() => {
    let buffer = '';

    const spawnBurst = () => {
      const container = document.createElement('div');
      Object.assign(container.style, {
        position: 'fixed',
        inset: '0',
        zIndex: '96',
        pointerEvents: 'none',
      } as CSSStyleDeclaration);

      for (let i = 0; i < 42; i++) {
        const p = document.createElement('div');
        const size = 4 + Math.random() * 8;
        const angle = (Math.PI * 2 * i) / 42 + Math.random() * 0.6;
        const dist = 90 + Math.random() * 260;
        const hue = Math.random() > 0.5 ? '#A855F7' : '#E879F9';
        Object.assign(p.style, {
          position: 'fixed',
          left: '50%',
          top: `${30 + Math.random() * 30}%`,
          width: `${size}px`,
          height: `${size}px`,
          borderRadius: '50%',
          background: hue,
          boxShadow: `0 0 ${8 + size * 2}px ${hue}`,
          transition: 'transform 1.1s cubic-bezier(0.16,1,0.3,1), opacity 1.1s ease-out',
        } as CSSStyleDeclaration);
        container.appendChild(p);

        requestAnimationFrame(() => {
          p.style.transform = `translate(${Math.cos(angle) * dist}px, ${Math.sin(angle) * dist}px) scale(0)`;
          p.style.opacity = '0';
        });
      }
      document.body.appendChild(container);
      window.setTimeout(() => container.remove(), 1400);
    };

    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || (e.target as HTMLElement)?.isContentEditable) return;
      if (e.key.length !== 1) return;
      buffer = (buffer + e.key.toLowerCase()).slice(-5);
      if (buffer === 'infix') {
        buffer = '';
        spawnBurst();
      }
    };

    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return null;
}
