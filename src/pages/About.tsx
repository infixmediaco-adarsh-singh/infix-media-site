import { motion } from 'framer-motion';
import { useState } from 'react';
import { SectionHeading } from '@/components/SectionHeading';
import MagneticButton from '@/components/MagneticButton';
import { CountUpStat } from '@/components/SharedUI';
import { TEAM, MILESTONES } from '@/data/content';

function TeamCard({ member, i }: { member: (typeof TEAM)[number]; i: number }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ delay: (i % 3) * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={() => setFlipped(true)}
      onMouseLeave={() => setFlipped(false)}
      className="[perspective:1000px]"
    >
      <div
        className="relative h-[380px] w-full transition-transform duration-700 ease-agency [transform-style:preserve-3d]"
        style={{ transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)' }}
      >
        <div className="absolute inset-0 overflow-hidden rounded-2xl border border-white/10 [backface-visibility:hidden]">
          <img src={member.photo} alt={member.name} loading="lazy" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-midnight via-transparent to-transparent" />
          <div className="absolute bottom-0 p-5">
            <h3 className="font-display text-lg font-bold text-white">{member.name}</h3>
            <p className="text-sm text-violet-soft">{member.role}</p>
          </div>
        </div>
        <div className="absolute inset-0 flex flex-col justify-center rounded-2xl border border-violet-neon/30 bg-gradient-to-br from-violet-electric/20 to-midnight-card p-7 [backface-visibility:hidden] [transform:rotateY(180deg)]">
          <span className="font-display text-xs font-semibold uppercase tracking-[0.3em] text-violet-soft">
            {member.role}
          </span>
          <h3 className="mt-3 font-display text-2xl font-bold text-white">{member.name}</h3>
          <p className="mt-4 text-sm leading-relaxed text-agency-body">{member.bio}</p>
        </div>
      </div>
    </motion.div>
  );
}

export default function About() {
  return (
    <>
      <section className="relative overflow-hidden pb-16 pt-40 sm:pt-48">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_0%,rgba(124,58,237,0.18),transparent_55%)]" />
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="About us"
            title={<>A small team with <span className="text-gradient-violet">outsized outcomes.</span></>}
          >
            Infix Media started in 2019 with two people, one desk and a borrowed camera. The
            conviction: big-agency craft without big-agency bloat. Six years and 100+ projects
            later, that's still the whole model.
          </SectionHeading>

          <div className="mt-16 grid grid-cols-2 gap-8 lg:grid-cols-4">
            <CountUpStat value={18} suffix="" label="Specialists on team" />
            <CountUpStat value={100} suffix="+" label="Projects shipped" />
            <CountUpStat value={6} suffix="" label="Years in business" />
            <CountUpStat value={98} suffix="%" label="Clients who stay" />
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading eyebrow="The crew" title="People, not resources.">
            Senior hands on every project. No juniors learning on your budget.
          </SectionHeading>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {TEAM.map((m, i) => (
              <TeamCard key={m.name} member={m} i={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <SectionHeading eyebrow="Milestones" title="Six years, zero boring ones." center />
          <div className="relative mt-16 space-y-12 before:absolute before:left-[7px] before:top-2 before:h-full before:w-px before:bg-gradient-to-b before:from-violet-electric before:via-violet-neon before:to-transparent">
            {MILESTONES.map((m, i) => (
              <motion.div
                key={m.year}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ delay: i * 0.05, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="relative pl-10"
              >
                <div className="absolute left-0 top-1.5 h-[15px] w-[15px] rounded-full border-2 border-violet-neon bg-midnight" />
                <span className="font-display text-sm font-bold tracking-widest text-violet-soft">{m.year}</span>
                <h3 className="mt-1 font-display text-xl font-bold text-white">{m.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-agency-body">{m.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-28 pt-8 text-center">
        <MagneticButton to="/enquire">Work with us</MagneticButton>
      </section>
    </>
  );
}
