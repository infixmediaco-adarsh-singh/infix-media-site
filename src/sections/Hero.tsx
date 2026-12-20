import { Suspense, lazy } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import MagneticButton from '@/components/MagneticButton';
import { RevealText } from '@/components/SectionHeading';
import { ShowreelModal } from '@/components/ShowreelModal';
import Scene from '@/three/Scene';

const Hero3D = lazy(() => import('@/three/Scene'));

export default function Hero() {
  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden">
      <Suspense fallback={null}>
        <Hero3D className="absolute inset-0" variant="hero" />
      </Suspense>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(7,5,15,0.75)_100%)]" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-24 pt-32 sm:px-8">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-xs font-semibold uppercase tracking-[0.4em] text-violet-soft"
        >
          Infix Media — Creative Agency
        </motion.p>

        <h1 className="mt-6 font-display text-[11vw] font-bold leading-[0.95] tracking-tight text-white sm:text-[9vw] lg:text-[7.5rem]">
          <RevealText text="WE MAKE BRANDS" />
          <br />
          <span className="text-gradient-violet">
            <RevealText text="IMPOSSIBLE TO IGNORE." />
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mt-7 max-w-xl text-base leading-relaxed text-agency-body sm:text-lg"
        >
          Strategy, content & digital experiences that turn attention into growth. 100+ launches.
          12M+ reach. Zero boring work.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.7, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex flex-wrap items-center gap-6"
        >
          <MagneticButton to="/enquire">
            Start a Project
            <ArrowRight size={16} />
          </MagneticButton>
          <ShowreelModal />
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2 }}
      >
        <div className="flex flex-col items-center gap-2">
          <span className="font-display text-[10px] uppercase tracking-[0.3em] text-ink-dim">Scroll</span>
          <div className="h-10 w-px overflow-hidden bg-white/15">
            <motion.div
              className="h-4 w-px bg-violet-neon"
              animate={{ y: [0, 40] }}
              transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
