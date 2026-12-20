import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Target, Clapperboard, Share2, Rocket, MonitorSmartphone, Users, Camera, Sparkles, ArrowUpRight,
  type LucideIcon,
} from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';
import TiltCard from '@/components/TiltCard';
import { SERVICES } from '@/data/content';

const ICONS: Record<string, LucideIcon> = {
  Target, Clapperboard, Share2, Rocket, MonitorSmartphone, Users, Camera, Sparkles,
};

export default function ServicesGrid() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="What we do"
            title={<>Services that <span className="text-gradient-violet">compound.</span></>}
          >
            Eight capabilities under one roof, built to work together. Pick one or plug in the full engine.
          </SectionHeading>
          <Link
            to="/services"
            className="group flex items-center gap-2 font-display text-sm font-semibold text-violet-soft"
          >
            All services
            <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((svc, i) => {
            const Icon = ICONS[svc.icon] ?? Target;
            return (
              <motion.div
                key={svc.id}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ delay: (i % 4) * 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="group"
              >
                <TiltCard className="h-full">
                  <Link
                    to={`/services#${svc.id}`}
                    className="flex h-full flex-col rounded-2xl glass p-6"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-violet-electric/25 to-magenta/20 text-violet-soft transition-all duration-500 group-hover:from-violet-electric group-hover:to-violet-neon group-hover:text-white group-hover:shadow-[0_0_30px_rgba(168,85,247,0.5)]">
                      <Icon size={22} />
                    </div>
                    <h3 className="mt-5 font-display text-lg font-semibold text-white">{svc.name}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-agency-body">{svc.blurb}</p>
                  </Link>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
