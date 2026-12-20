import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { Search, Compass, PenTool, Rocket, TrendingUp, type LucideIcon } from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';
import { PROCESS_STEPS } from '@/data/content';

const STEP_ICONS: Record<string, LucideIcon> = {
  discover: Search,
  strategize: Compass,
  create: PenTool,
  launch: Rocket,
  scale: TrendingUp,
};

export default function ProcessTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.75', 'end 0.6'],
  });
  const lineScale = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  const glowY = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section className="relative py-24 sm:py-32" ref={containerRef}>
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="How we work"
          title={<>A process that removes <span className="text-gradient-violet">guesswork.</span></>}
          center
        >
          Five steps. No black boxes. You always know what's happening and why.
        </SectionHeading>

        <div className="relative mt-20">
          <div className="absolute left-[27px] top-0 h-full w-px bg-white/10 sm:left-1/2" />
          <motion.div
            className="absolute left-[27px] top-0 h-full w-px origin-top bg-gradient-to-b from-violet-electric via-violet-neon to-magenta sm:left-1/2"
            style={{ scaleY: lineScale }}
          />
          <motion.div
            className="absolute left-[27px] h-10 w-10 -translate-x-1/2 rounded-full bg-violet-neon/30 blur-xl sm:left-1/2"
            style={{ top: glowY }}
          />

          <div className="space-y-16">
            {PROCESS_STEPS.map((step, i) => {
              const Icon = STEP_ICONS[step.id] ?? Search;
              const left = i % 2 === 0;
              return (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  className={`relative flex items-start gap-6 pl-16 sm:w-1/2 sm:gap-0 sm:pl-0 ${
                    left
                      ? 'sm:pr-14 sm:text-right'
                      : 'sm:ml-auto sm:pl-14'
                  }`}
                >
                  <div
                    className={`absolute top-0 flex h-14 w-14 items-center justify-center rounded-full border border-violet-neon/40 bg-midnight-card shadow-[0_0_24px_rgba(124,58,237,0.4)] ${
                      left
                        ? 'left-0 sm:-right-7 sm:left-auto'
                        : 'left-0 sm:-left-7'
                    }`}
                  >
                    <Icon size={20} className="text-violet-soft" />
                  </div>
                  <div>
                    <span className="font-display text-xs font-bold uppercase tracking-[0.3em] text-violet-soft">
                      Step {i + 1}
                    </span>
                    <h3 className="mt-2 font-display text-2xl font-bold text-white">{step.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-agency-body sm:text-base">{step.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
