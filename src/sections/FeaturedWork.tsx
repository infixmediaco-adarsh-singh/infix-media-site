import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';
import { CursorLink } from '@/components/ShowreelModal';
import { PROJECTS } from '@/data/content';

export default function FeaturedWork() {
  const featured = PROJECTS.slice(0, 4);

  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Featured work"
          title={<>Proof, not <span className="text-gradient-violet">promises.</span></>}
        >
          A selection of launches we're proud of. Every one has a number attached.
        </SectionHeading>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {featured.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ delay: (i % 2) * 0.12, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className={i % 2 === 1 ? 'md:mt-16' : ''}
            >
              <CursorLink to={`/work/${p.id}`} className="group block">
                <div className="relative overflow-hidden rounded-2xl border border-white/10">
                  <div className="aspect-[16/10] overflow-hidden">
                    <img
                      src={p.image}
                      alt={p.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-all duration-700 ease-agency group-hover:scale-105"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/20 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-95" />
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full border border-violet-neon/40 bg-violet-electric/20 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-violet-soft backdrop-blur-sm">
                        {p.category}
                      </span>
                      <span className="text-[11px] uppercase tracking-wider text-ink-dim">{p.year}</span>
                    </div>
                    <h3 className="mt-3 font-display text-xl font-bold text-white sm:text-2xl">{p.title}</h3>
                    <p className="mt-1 text-sm text-violet-soft opacity-0 transition-all duration-500 group-hover:opacity-100">
                      {p.result}
                    </p>
                  </div>
                  <div className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-midnight/60 opacity-0 backdrop-blur-sm transition-all duration-500 group-hover:opacity-100">
                    <ArrowUpRight size={18} className="text-white" />
                  </div>
                </div>
              </CursorLink>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
