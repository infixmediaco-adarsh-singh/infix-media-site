import { motion } from 'framer-motion';
import { CountUpStat } from '@/components/SharedUI';

const stats = [
  { value: 100, suffix: '+', label: 'Projects delivered' },
  { value: 28, suffix: '+', label: 'Brands scaled' },
  { value: 12, suffix: 'M+', label: 'Reach generated' },
  { value: 98, suffix: '%', label: 'Client retention' },
];

export default function StatsBar() {
  return (
    <section className="relative py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-2 gap-10 sm:gap-8 lg:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <CountUpStat {...s} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
