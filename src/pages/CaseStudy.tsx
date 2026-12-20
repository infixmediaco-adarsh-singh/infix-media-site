import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import MagneticButton from '@/components/MagneticButton';
import { CountUpStat } from '@/components/SharedUI';
import { PROJECTS } from '@/data/content';

export default function CaseStudy() {
  const { id } = useParams();
  const idx = PROJECTS.findIndex((p) => p.id === id);
  const project = PROJECTS[idx];

  if (!project) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center gap-6 px-5 pt-24 text-center">
        <h1 className="font-display text-4xl font-bold text-white">Case study not found</h1>
        <MagneticButton to="/work">Back to all work</MagneticButton>
      </div>
    );
  }

  const next = PROJECTS[(idx + 1) % PROJECTS.length];

  return (
    <>
      <section className="relative pt-40 sm:pt-48">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Link to="/work" className="inline-flex items-center gap-2 text-sm text-agency-body transition-colors hover:text-violet-soft">
            <ArrowLeft size={16} /> All work
          </Link>
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8"
          >
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-violet-neon/40 bg-violet-electric/20 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-violet-soft">
                {project.category}
              </span>
              <span className="text-xs uppercase tracking-wider text-ink-dim">{project.year}</span>
            </div>
            <h1 className="mt-5 font-display text-4xl font-bold text-white sm:text-6xl">{project.title}</h1>
          </motion.div>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.15, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden rounded-3xl border border-white/10"
          >
            <img src={project.image} alt={project.title} className="aspect-[16/8] w-full object-cover" />
          </motion.div>
        </div>
      </section>

      <section className="pb-20">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-3">
          {[
            { label: 'The problem', text: project.problem },
            { label: 'Our solution', text: project.solution },
          ].map((block, i) => (
            <motion.div
              key={block.label}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <h2 className="font-display text-xs font-bold uppercase tracking-[0.3em] text-violet-soft">
                {block.label}
              </h2>
              <p className="mt-4 leading-relaxed text-agency-body">{block.text}</p>
            </motion.div>
          ))}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ delay: 0.2, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-2xl glass p-6"
          >
            <h2 className="font-display text-xs font-bold uppercase tracking-[0.3em] text-violet-soft">Headline result</h2>
            <p className="mt-4 font-display text-2xl font-bold text-white">{project.result}</p>
          </motion.div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-agency-soft py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-5 sm:grid-cols-3 sm:px-8">
          {project.results.map((r) => (
            <CountUpStat key={r.label} value={r.value} suffix={r.suffix} label={r.label} />
          ))}
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-5 sm:px-8">
          <MagneticButton to={`/work/${next.id}`} variant="outline">
            Next case: {next.title.split('—')[0].trim()} <ArrowRight size={15} />
          </MagneticButton>
          <MagneticButton to="/enquire">Start your project</MagneticButton>
        </div>
      </section>
    </>
  );
}
