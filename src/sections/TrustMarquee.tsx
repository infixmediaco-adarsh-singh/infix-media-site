import { CLIENTS } from '@/data/content';

export default function TrustMarquee() {
  const items = [...CLIENTS, ...CLIENTS];
  return (
    <section className="border-y border-white/10 bg-agency-soft py-8">
      <p className="mb-6 text-center font-display text-xs font-semibold uppercase tracking-[0.35em] text-ink-dim">
        Trusted by ambitious brands
      </p>
      <div className="marquee relative overflow-hidden" aria-hidden>
        <div className="marquee-track flex w-max items-center gap-16 px-8">
          {items.map((name, i) => (
            <span
              key={`${name}-${i}`}
              className="whitespace-nowrap font-display text-2xl font-bold tracking-widest text-white/25 transition-colors hover:text-white/60"
            >
              {name}
            </span>
          ))}
        </div>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[var(--bg-soft)] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[var(--bg-soft)] to-transparent" />
      </div>
    </section>
  );
}
