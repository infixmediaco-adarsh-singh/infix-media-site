import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Mail, Phone, MapPin, Clock, MessageCircle, Instagram, Linkedin, Youtube } from 'lucide-react';
import EnquiryForm from '@/components/EnquiryForm';
import Scene from '@/three/Scene';
import { CONTACT } from '@/data/content';

const SERVICE_PARAM_MAP: Record<string, string> = {
  branding: 'Branding',
  video: 'Video',
  social: 'Social Media',
  ads: 'Ads',
  web: 'Web Design',
  influencer: 'Influencer',
  photography: 'Photography',
  motion: 'Other',
};

export default function Enquire() {
  const [params] = useSearchParams();
  const preselected = useMemo(() => {
    const svc = params.get('service');
    return svc && SERVICE_PARAM_MAP[svc] ? [SERVICE_PARAM_MAP[svc]] : [];
  }, [params]);

  return (
    <section className="relative min-h-screen overflow-hidden pb-24 pt-32">
      <Scene className="fixed inset-0 -z-10" variant="background" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_20%,rgba(124,58,237,0.14),transparent_60%)]" />

      <div className="mx-auto grid max-w-7xl gap-14 px-5 pt-12 sm:px-8 lg:grid-cols-2 lg:gap-20">
        {/* Left — vision */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h1 className="font-display text-5xl font-bold leading-[1.02] text-white sm:text-6xl">
            Tell us about <span className="text-gradient-violet">your vision.</span>
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-agency-body">
            Four short steps. One honest conversation. No 40-page proposal theatre — just a plan
            and a number within a day.
          </p>

          <ul className="mt-10 space-y-5">
            <li className="flex items-center gap-4">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-electric/20 text-violet-soft">
                <Mail size={18} />
              </span>
              <div>
                <div className="font-display text-sm font-bold text-white">Email</div>
                <a href={`mailto:${CONTACT.email}`} className="text-sm text-agency-body hover:text-violet-soft">{CONTACT.email}</a>
              </div>
            </li>
            <li className="flex items-center gap-4">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-electric/20 text-violet-soft">
                <Phone size={18} />
              </span>
              <div>
                <div className="font-display text-sm font-bold text-white">Phone</div>
                <a href={`tel:${CONTACT.phone.replace(/\s/g, '')}`} className="text-sm text-agency-body hover:text-violet-soft">{CONTACT.phone}</a>
              </div>
            </li>
            <li className="flex items-center gap-4">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#25D366]/20 text-[#25D366]">
                <MessageCircle size={18} />
              </span>
              <div>
                <div className="font-display text-sm font-bold text-white">WhatsApp</div>
                <a
                  href={`https://wa.me/${CONTACT.whatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm text-agency-body hover:text-violet-soft"
                >
                  Chat with us instantly
                </a>
              </div>
            </li>
            <li className="flex items-center gap-4">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-electric/20 text-violet-soft">
                <MapPin size={18} />
              </span>
              <div>
                <div className="font-display text-sm font-bold text-white">Studio</div>
                <span className="text-sm text-agency-body">{CONTACT.address}</span>
              </div>
            </li>
            <li className="flex items-center gap-4">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-electric/20 text-violet-soft">
                <Clock size={18} />
              </span>
              <div>
                <div className="font-display text-sm font-bold text-white">Hours</div>
                <span className="text-sm text-agency-body">{CONTACT.hours}</span>
              </div>
            </li>
          </ul>

          <div className="mt-10 flex gap-3">
            {[Instagram, Linkedin, Youtube].map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label="Social link"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-agency-body transition-colors hover:border-violet-neon hover:text-violet-soft"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        {/* Right — enquiry form */}
        <div>
          <EnquiryForm preselected={preselected} />
        </div>
      </div>
    </section>
  );
}

