import { motion } from 'framer-motion';
import { ArrowUpRight, Clock } from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';
import { BLOG_POSTS } from '@/data/content';

export default function Blog() {
  return (
    <>
      <section className="relative overflow-hidden pb-12 pt-40 sm:pt-48">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_30%_0%,rgba(124,58,237,0.16),transparent_55%)]" />
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Insights"
            title={<>Notes from the <span className="text-gradient-violet">front lines.</span></>}
          >
            What we're learning from live campaigns, in plain language. No fluff pieces.
          </SectionHeading>
        </div>
      </section>

      <section className="pb-28">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-3">
          {BLOG_POSTS.map((post, i) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: (i % 3) * 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="group cursor-pointer rounded-2xl glass p-7 transition-all duration-500 hover:border-violet-neon/40 hover:shadow-[0_16px_50px_rgba(124,58,237,0.18)]"
            >
              <div className="flex items-center justify-between">
                <span className="rounded-full border border-violet-neon/30 bg-violet-electric/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-violet-soft">
                  {post.category}
                </span>
                <ArrowUpRight
                  size={18}
                  className="text-ink-dim transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-violet-soft"
                />
              </div>
              <h2 className="mt-5 font-display text-xl font-bold leading-snug text-white">{post.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-agency-body">{post.excerpt}</p>
              <div className="mt-6 flex items-center gap-3 text-xs text-ink-dim">
                <span>{post.date}</span>
                <span className="flex items-center gap-1">
                  <Clock size={12} /> {post.read} read
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </section>
    </>
  );
}
