import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * Full-screen violet wipe with the logo between routes.
 */
export default function PageTransition({ children }: { children: React.ReactNode }) {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={location.pathname}
          className="pointer-events-none fixed inset-0 z-[85] flex items-center justify-center bg-gradient-to-br from-violet-electric via-violet-neon to-magenta"
          initial={{ scaleY: 1 }}
          animate={{ scaleY: 0 }}
          exit={{ scaleY: 0 }}
          transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          style={{ transformOrigin: 'top' }}
        >
          <span className="font-display text-4xl font-bold tracking-widest text-white opacity-90">
            INFIX
          </span>
        </motion.div>
      </AnimatePresence>
      {children}
    </>
  );
}
