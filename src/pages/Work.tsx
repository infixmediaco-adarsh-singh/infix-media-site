import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';
import { CursorLink } from '@/components/ShowreelModal';
import { PROJECTS } from '@/data/content';

const FILTERS = ['All', 'Video', 'Branding', 'Social', 'Web'] as const;

export default function Work() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('All');
  const filtered = filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <>
      <section className="relative overflow-hidden pb-12 pt-40 sm:pt-48">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(124,58,237,0.16),transparent_55%)]" />
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Our work"
            title={<>Work that <span className="text-gradient-violet">worked.</span></>}
          >
            Case studies with real numbers. Click any project for the full story.
          </SectionHeading>

          <div className="mt-10 flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`rounded-full px-5 py-2 font-display text-sm font-semibold transition-all duration-300 ${
                  filter === f
                    ? 'bg-gradient-to-r from-violet-electric to-violet-neon text-white shadow-[0_6px_24px_rgba(124,58,237,0.4)]'
                    : 'border border-white/15 text-agency-body hover:border-violet-neon/50 hover:text-white'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <motion.div layout className="grid gap-6 md:grid-cols-2">
            <AnimatePresence mode="popLayout">
              {filtered.map((p) => (
                <motion.div
                  key={p.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                >
                  <CursorLink to={`/work/${p.id}`} className="group block">
                    <div className="relative overflow-hidden rounded-2xl border border-white/10">
                      <div className="aspect-[16/10] overflow-hidden">
                        <img
                          src={p.image}
                          alt={p.title}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-700 ease-agency group-hover:scale-105"
                        />
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/20 to-transparent opacity-80" />
                      <div className="absolute inset-x-0 bottom-0 p-6">
                        <div className="flex items-center gap-2">
                          <span className="rounded-full border border-violet-neon/40 bg-violet-electric/20 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-violet-soft backdrop-blur-sm">
                            {p.category}
                          </span>
                          <span className="text-[11px] uppercase tracking-wider text-ink-dim">{p.year}</span>
                        </div>
                        <h3 className="mt-3 font-display text-xl font-bold text-white">{p.title}</h3>
                        <p className="mt-1 text-sm text-violet-soft">{p.result}</p>
                      </div>
                      <div className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-midnight/60 opacity-0 backdrop-blur-sm transition-opacity duration-500 group-hover:opacity-100">
                        <ArrowUpRight size={18} className="text-white" />
                      </div>
                    </div>
                  </CursorLink>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </>
  );
}
