import Hero from '@/sections/Hero';
import TrustMarquee from '@/sections/TrustMarquee';
import StatsBar from '@/sections/StatsBar';
import ServicesGrid from '@/sections/ServicesGrid';
import FeaturedWork from '@/sections/FeaturedWork';
import ProcessTimeline from '@/sections/ProcessTimeline';
import WhyInfix from '@/sections/WhyInfix';
import Testimonials from '@/sections/Testimonials';
import CTABanner from '@/sections/CTABanner';

export default function Home() {
  return (
    <>
      <Hero />
      <TrustMarquee />
      <StatsBar />
      <ServicesGrid />
      <FeaturedWork />
      <ProcessTimeline />
      <WhyInfix />
      <Testimonials />
      <CTABanner />
    </>
  );
}
