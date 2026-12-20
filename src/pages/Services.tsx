import { motion } from 'framer-motion';
import { Check, ArrowRight } from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';
import MagneticButton from '@/components/MagneticButton';
import { SERVICES } from '@/data/content';

const DETAILS: Record<string, { deliverables: string[]; process: string[] }> = {
  branding: {
    deliverables: ['Market & competitor audit', 'Positioning + messaging framework', 'Logo & visual identity system', 'Brand guidelines book', 'Launch asset kit'],
    process: ['Deep-dive workshop', 'Strategy & positioning', 'Identity design sprints', 'Rollout & guidelines'],
  },
  video: {
    deliverables: ['Concept & scriptwriting', 'Direction + full crew shoot', 'Editing, colour & sound design', 'Cutdowns for reels/shorts', '2 revision rounds'],
    process: ['Brief & references', 'Script + storyboard', 'Production day(s)', 'Post & delivery'],
  },
  social: {
    deliverables: ['Content calendar (monthly)', '12–20 static + video posts', 'Community management', 'Monthly analytics report'],
    process: ['Audit & voice setup', 'Calendar & shoot days', 'Publishing & engagement', 'Review & iterate'],
  },
  ads: {
    deliverables: ['Account & funnel audit', 'Creative testing framework', 'Campaign build & management', 'Landing page CRO input', 'Weekly reporting'],
    process: ['Tracking setup', 'Creative sprint', 'Launch & learn', 'Scale winners'],
  },
  web: {
    deliverables: ['UX architecture & wireframes', 'Custom UI design', 'Responsive development', 'CMS + analytics setup', 'SEO & performance pass'],
    process: ['Discovery & sitemap', 'Design system', 'Build & QA', 'Launch & handover'],
  },
  influencer: {
    deliverables: ['Creator research & casting', 'Briefs & contracts', 'Campaign coordination', 'Usage rights management', 'Reach & save-rate report'],
    process: ['Goal & audience match', 'Creator shortlists', 'Brief & approve', 'Track & report'],
  },
  photography: {
    deliverables: ['Moodboard & shot list', 'Studio/location shoot day', 'Professional retouching', 'Web + print ready files'],
    process: ['Shot list approval', 'Shoot day', 'Edit & select', 'Retouch & deliver'],
  },
  motion: {
    deliverables: ['Script & style frames', '2D/3D animation', 'Sound design', 'Formats for every platform'],
    process: ['Script & boards', 'Style frames', 'Animation', 'Sound & delivery'],
  },
};

export default function Services() {
  return (
    <>
      <section className="relative overflow-hidden pb-10 pt-40 sm:pt-48">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_0%,rgba(124,58,237,0.18),transparent_55%)]" />
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Services"
            title={<>Everything a brand needs <span className="text-gradient-violet">to be seen.</span></>}
          >
            Clear deliverables. A thoughtful process. Built around your goals.
          </SectionHeading>
        </div>
      </section>

      <section className="pb-28">
        <div className="mx-auto max-w-7xl space-y-6 px-5 sm:px-8">
          {SERVICES.map((svc, i) => {
            const d = DETAILS[svc.id];
            return (
              <motion.article
                key={svc.id}
                id={svc.id}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="scroll-mt-24 rounded-3xl glass p-8 sm:p-10"
              >
                <div className="grid gap-10 lg:grid-cols-2">
                  <div>
                    <span className="font-display text-xs font-bold tracking-[0.3em] text-violet-soft">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <h2 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">{svc.name}</h2>
                    <p className="mt-3 text-sm leading-relaxed text-agency-body">{svc.blurb}</p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {svc.tags.map((t) => (
                        <span key={t} className="rounded-full border border-white/15 px-3 py-1 text-[11px] text-ink-dim">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h3 className="font-display text-sm font-semibold uppercase tracking-widest text-white">Deliverables</h3>
                    <ul className="mt-4 space-y-2.5">
                      {d.deliverables.map((del) => (
                        <li key={del} className="flex items-start gap-2.5 text-sm text-agency-body">
                          <Check size={15} className="mt-0.5 shrink-0 text-violet-neon" />
                          {del}
                        </li>
                      ))}
                    </ul>
                    <h3 className="mt-8 font-display text-sm font-semibold uppercase tracking-widest text-white">Process</h3>
                    <ol className="mt-4 space-y-2 text-sm text-agency-body">
                      {d.process.map((p, pi) => (
                        <li key={p} className="flex gap-3">
                          <span className="font-display font-bold text-violet-soft">{pi + 1}.</span> {p}
                        </li>
                      ))}
                    </ol>
                    <MagneticButton to={`/enquire?service=${svc.id}`} className="mt-6 w-full">
                      Discuss this service <ArrowRight size={15} />
                    </MagneticButton>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>
    </>
  );
}
