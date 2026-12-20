import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, BadgeCheck } from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';
import { TESTIMONIALS } from '@/data/content';

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!auto) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % TESTIMONIALS.length), 5000);
    return () => window.clearInterval(id);
  }, [auto]);

  const t = TESTIMONIALS[index];

  return (
    <section
      className="relative py-24 sm:py-32"
      onMouseEnter={() => setAuto(false)}
      onMouseLeave={() => setAuto(true)}
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Client love"
          title={<>Rated <span className="text-gradient-violet">5.0</span> by the people who pay us.</>}
          center
        />

        <div className="mt-8 flex justify-center">
          <div className="flex items-center gap-2 rounded-full glass px-5 py-2.5">
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={14} className="fill-amber-400 text-amber-400" />
              ))}
            </div>
            <span className="font-display text-sm font-bold text-white">5.0</span>
            <span className="text-xs text-ink-dim">· 87 reviews</span>
            <BadgeCheck size={15} className="text-violet-soft" />
          </div>
        </div>

        <div className="relative mt-12 min-h-[300px] sm:min-h-[260px]">
          <AnimatePresence mode="wait">
            <motion.figure
              key={index}
              initial={{ opacity: 0, y: 32, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -24, scale: 0.98 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="mx-auto max-w-3xl rounded-3xl glass p-8 text-center sm:p-12"
            >
              <div className="flex justify-center gap-1">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} size={16} className="fill-amber-400 text-amber-400" />
                ))}
              </div>
              <blockquote className="mt-6 font-display text-xl font-medium leading-relaxed text-white sm:text-2xl">
                "{t.quote}"
              </blockquote>
              <figcaption className="mt-8 flex items-center justify-center gap-4">
                <img
                  src={t.photo}
                  alt={t.name}
                  loading="lazy"
                  className="h-12 w-12 rounded-full border border-violet-neon/40 object-cover"
                />
                <div className="text-left">
                  <div className="font-display text-sm font-bold text-white">{t.name}</div>
                  <div className="text-xs text-ink-dim">{t.role}</div>
                </div>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>

        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            onClick={() => setIndex((index - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:border-violet-neon hover:text-violet-soft"
            aria-label="Previous testimonial"
          >
            <ChevronLeft size={18} />
          </button>
          <div className="flex gap-2">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                aria-label={`Go to testimonial ${i + 1}`}
                className={`h-1.5 rounded-full transition-all duration-400 ${
                  i === index ? 'w-8 bg-violet-neon' : 'w-1.5 bg-white/25 hover:bg-white/50'
                }`}
              />
            ))}
          </div>
          <button
            onClick={() => setIndex((index + 1) % TESTIMONIALS.length)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:border-violet-neon hover:text-violet-soft"
            aria-label="Next testimonial"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
