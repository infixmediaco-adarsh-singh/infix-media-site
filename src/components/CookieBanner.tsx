import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

const COOKIE_KEY = 'infix_cookie_ok';

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem(COOKIE_KEY)) {
      const id = window.setTimeout(() => setVisible(true), 2500);
      return () => window.clearTimeout(id);
    }
  }, []);

  const dismiss = () => {
    localStorage.setItem(COOKIE_KEY, '1');
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 120, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 120, opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-24 left-1/2 z-[87] w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 rounded-2xl glass-strong p-4 sm:bottom-6"
          role="dialog"
          aria-label="Cookie consent"
        >
          <div className="flex items-start gap-3">
            <p className="flex-1 text-xs leading-relaxed text-agency-body">
              We use a few cookies to understand how the site performs. No creepy tracking, no data
              selling. <a href="#" className="text-violet-soft underline">Privacy policy</a>
            </p>
            <div className="flex shrink-0 items-center gap-2">
              <button
                onClick={dismiss}
                className="rounded-full bg-gradient-to-r from-violet-electric to-violet-neon px-4 py-2 text-xs font-semibold text-white"
              >
                Sounds good
              </button>
              <button onClick={dismiss} aria-label="Dismiss" className="text-ink-dim hover:text-white">
                <X size={16} />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
