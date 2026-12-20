import Scene from '@/three/Scene';
import MagneticButton from '@/components/MagneticButton';
import { RevealText } from '@/components/SectionHeading';

export default function CTABanner() {
  return (
    <section className="relative overflow-hidden py-32 sm:py-44">
      <Scene className="absolute inset-0" variant="tunnel" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,rgba(7,5,15,0.85)_90%)]" />

      <div className="relative z-10 mx-auto max-w-5xl px-5 text-center sm:px-8">
        <h2 className="font-display text-[13vw] font-bold leading-[0.95] tracking-tight text-white sm:text-7xl lg:text-8xl">
          <RevealText text="LET'S BUILD SOMETHING" />
          <br />
          <span className="text-gradient-violet">
            <RevealText text="LEGENDARY." />
          </span>
        </h2>
        <p className="mx-auto mt-7 max-w-xl text-base text-agency-body sm:text-lg">
          The brands you remember took a first step. This one takes 60 seconds.
        </p>
        <div className="mt-10 flex justify-center">
          <MagneticButton to="/enquire" className="!px-10 !py-5 !text-base">
            Start Your Project
          </MagneticButton>
        </div>
        <p className="mt-5 text-xs text-ink-dim">No spam. We reply within 24 hours.</p>
      </div>
    </section>
  );
}
