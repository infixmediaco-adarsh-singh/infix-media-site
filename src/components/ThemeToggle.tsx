import { useEffect, useState } from 'react';

const themes = {
  dark: {
    '--bg': '#07050F',
    '--bg-soft': '#0D0A1A',
    '--text': '#FFFFFF',
    '--text-body': '#B8B3C7',
  },
  light: {
    '--bg': '#F7F6FB',
    '--bg-soft': '#FFFFFF',
    '--text': '#17131F',
    '--text-body': '#4C4658',
  },
} as const;

type ThemeKey = keyof typeof themes;

export default function ThemeToggle() {
  const [theme, setTheme] = useState<ThemeKey>('dark');

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('light', theme === 'light');
    Object.entries(themes[theme]).forEach(([k, v]) => root.style.setProperty(k, v));
    const meta = document.querySelector('meta[name="theme-color"]');
    meta?.setAttribute('content', themes[theme]['--bg']);
  }, [theme]);

  return (
    <button
      onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
      className="relative flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:border-violet-neon/60 hover:text-violet-soft"
    >
      {theme === 'dark' ? (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
        </svg>
      ) : (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        </svg>
      )}
    </button>
  );
}
