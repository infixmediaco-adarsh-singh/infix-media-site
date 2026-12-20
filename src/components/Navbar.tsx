import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useScrollDirection } from '@/hooks/useScrollHelpers';
import { useTextScramble } from '@/hooks/useCountUp';

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/work', label: 'Work' },
  { to: '/blog', label: 'Insights' },
  { to: '/enquire', label: 'Enquire' },
];

function ScrambleLink({ to, label, onClick }: { to: string; label: string; onClick?: () => void }) {
  const [hover, setHover] = useState(false);
  const out = useTextScramble(label, hover);
  return (
    <Link
      to={to}
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className="font-display text-sm font-medium tracking-wide text-agency-body transition-colors hover:text-white"
    >
      {out}
    </Link>
  );
}

export default function Navbar() {
  const { direction, scrolled } = useScrollDirection();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -80 }}
        animate={{ y: direction === 'down' && scrolled ? -80 : 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed inset-x-0 top-0 z-[80] transition-colors duration-500 ${
          scrolled ? 'glass-strong shadow-[0_8px_40px_rgba(7,5,15,0.5)]' : 'bg-transparent'
        }`}
      >
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
          <a href="https://www.instagram.com/infix_media?bqrl=aWo5OHF6bmxtNG12" target="_blank" rel="noreferrer" className="font-display text-lg sm:text-xl font-bold tracking-wider text-white" aria-label="Infix Media on Instagram">
            INFIX MEDIA
          </a>
          <div className="hidden items-center gap-8 md:flex">
            {LINKS.map((l) => (
              <ScrambleLink key={l.to} to={l.to} label={l.label} />
            ))}
          </div>
          <div className="flex items-center gap-3">
            <Link
              to="/enquire"
              className="hidden rounded-full bg-gradient-to-r from-violet-electric to-violet-neon px-5 py-2 font-display text-sm font-semibold text-white transition-transform duration-300 hover:scale-105 md:block"
            >
              Start a Project
            </Link>
            <button
              className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 md:hidden"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
            >
              <span className="h-0.5 w-5 bg-white" />
              <span className="h-0.5 w-5 bg-white" />
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-[90] flex flex-col bg-midnight/95 backdrop-blur-2xl"
            initial={{ clipPath: 'circle(0% at 92% 5%)' }}
            animate={{ clipPath: 'circle(140% at 92% 5%)' }}
            exit={{ clipPath: 'circle(0% at 92% 5%)' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex h-16 items-center justify-between px-5">
              <a href="https://www.instagram.com/infix_media?bqrl=aWo5OHF6bmxtNG12" target="_blank" rel="noreferrer" className="font-display text-xl font-bold tracking-widest text-white" aria-label="Infix Media on Instagram">
                INFIX MEDIA
              </a>
              <button
                onClick={() => setMenuOpen(false)}
                className="flex h-9 w-9 items-center justify-center text-white"
                aria-label="Close menu"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="flex flex-1 flex-col justify-center gap-2 px-8">
              {LINKS.map((l, i) => (
                <motion.div
                  key={l.to}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15 + i * 0.07, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Link
                    to={l.to}
                    onClick={() => setMenuOpen(false)}
                    className="block py-3 font-display text-4xl font-bold text-white"
                  >
                    {l.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="mt-8"
              >
                <Link
                  to="/enquire"
                  onClick={() => setMenuOpen(false)}
                  className="inline-block rounded-full bg-gradient-to-r from-violet-electric to-magenta px-8 py-4 font-display font-semibold text-white"
                >
                  Start a Project
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
