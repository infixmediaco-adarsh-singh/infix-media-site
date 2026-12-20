import { motion } from 'framer-motion';
import {
  Palette, BarChart3, FileText, UserCheck, Zap, type LucideIcon,
} from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';
import { WHY_INFIX } from '@/data/content';

const ICONS: Record<string, LucideIcon> = { Palette, BarChart3, FileText, UserCheck, Zap };

export default function WhyInfix() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Why Infix"
          title={<>Built different, <span className="text-gradient-violet">on purpose.</span></>}
          center
        >
          Agencies sell hours. We sell outcomes. Here's what that looks like day to day.
        </SectionHeading>

        <div className="mt-14 grid auto-rows-[minmax(180px,auto)] gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_INFIX.map((item, i) => {
            const Icon = ICONS[item.icon] ?? Palette;
            const featured = i === 0;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ delay: i * 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className={featured ? 'sm:col-span-2 lg:row-span-2' : ''}
              >
                <div className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl glass p-7 transition-all duration-500 hover:border-violet-neon/40 hover:shadow-[0_20px_60px_rgba(124,58,237,0.2)]">
                  <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-violet-electric/10 blur-3xl transition-all duration-700 group-hover:bg-violet-neon/20" />
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-violet-electric/25 to-magenta/20 text-violet-soft transition-all duration-500 group-hover:from-violet-electric group-hover:to-violet-neon group-hover:text-white">
                    <Icon size={22} />
                  </div>
                  <div className="mt-8">
                    <h3 className={`font-display font-bold text-white ${featured ? 'text-2xl sm:text-3xl' : 'text-xl'}`}>
                      {item.title}
                    </h3>
                    <p className={`mt-3 leading-relaxed text-agency-body ${featured ? 'max-w-md text-base' : 'text-sm'}`}>
                      {item.desc}
                    </p>
                  </div>
                  {featured && (
                    <div className="mt-6 flex gap-6 border-t border-white/10 pt-5">
                      {[
                        ['7 days', 'to first concepts'],
                        ['21 days', 'to live campaign'],
                        ['24/7', 'dashboard access'],
                      ].map(([v, l]) => (
                        <div key={l}>
                          <div className="font-display text-xl font-bold text-violet-soft">{v}</div>
                          <div className="text-xs text-ink-dim">{l}</div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
