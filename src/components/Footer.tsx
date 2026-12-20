import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Linkedin, Youtube, Twitter, Mail, MapPin, Phone, Send } from 'lucide-react';
import { CONTACT } from '@/data/content';

const socials = [
  { icon: Instagram, href: 'https://www.instagram.com/infix_media?bqrl=aWo5OHF6bmxtNG12', label: 'Instagram' },
  { icon: Linkedin, href: 'https://linkedin.com/company/infixmedia', label: 'LinkedIn' },
  { icon: Youtube, href: 'https://youtube.com/@infixmedia', label: 'YouTube' },
  { icon: Twitter, href: 'https://x.com/infixmedia', label: 'X (Twitter)' },
];

const quickLinks = [
  { to: '/about', label: 'About Us' },
  { to: '/services', label: 'Services' },
  { to: '/work', label: 'Work' },
  { to: '/blog', label: 'Insights' },
  { to: '/enquire', label: 'Enquire' },
  { to: '/admin', label: 'Admin' },
];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-agency-base">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-neon/60 to-transparent" />
      <div className="mx-auto max-w-7xl px-5 pb-10 pt-20 sm:px-8">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <a href="https://www.instagram.com/infix_media?bqrl=aWo5OHF6bmxtNG12" target="_blank" rel="noreferrer" className="font-display text-2xl font-bold tracking-widest text-white" aria-label="Infix Media on Instagram">
              INFIX
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-agency-body">
              A creative media agency turning attention into growth. Strategy, content and digital
              experiences for ambitious brands.
            </p>
            <div className="mt-6 flex gap-3">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-agency-body transition-all duration-300 hover:border-violet-neon hover:text-violet-soft"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-2">
            <h4 className="font-display text-sm font-semibold uppercase tracking-widest text-white">Explore</h4>
            <ul className="mt-4 space-y-2.5">
              {quickLinks.map((l) => (
                <li key={l.to + l.label}>
                  <Link to={l.to} className="text-sm text-agency-body transition-colors hover:text-violet-soft">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="font-display text-sm font-semibold uppercase tracking-widest text-white">Contact</h4>
            <ul className="mt-4 space-y-3 text-sm text-agency-body">
              <li className="flex items-start gap-2">
                <Mail size={14} className="mt-0.5 shrink-0 text-violet-neon" />
                <a href={`mailto:${CONTACT.email}`} className="break-all hover:text-violet-soft">{CONTACT.email}</a>
              </li>
              <li className="flex items-start gap-2">
                <Phone size={14} className="mt-0.5 shrink-0 text-violet-neon" />
                <a href={`tel:${CONTACT.phone.replace(/\s/g, '')}`} className="hover:text-violet-soft">{CONTACT.phone}</a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={14} className="mt-0.5 shrink-0 text-violet-neon" />
                <span>{CONTACT.address}</span>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="font-display text-sm font-semibold uppercase tracking-widest text-white">
              Growth notes, monthly
            </h4>
            <p className="mt-4 text-sm text-agency-body">One email a month. Tactics we actually use. No spam.</p>
            {subscribed ? (
              <p className="mt-4 rounded-xl border border-violet-neon/40 bg-violet-electric/10 px-4 py-3 text-sm text-violet-soft">
                You're in. Watch your inbox.
              </p>
            ) : (
              <form
                className="mt-4 flex overflow-hidden rounded-full border border-white/15 focus-within:border-violet-neon/60"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (email.includes('@')) setSubscribed(true);
                }}
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  aria-label="Email for newsletter"
                  className="w-full bg-transparent px-4 py-3 text-sm text-white placeholder:text-ink-dim focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="flex items-center bg-gradient-to-r from-violet-electric to-violet-neon px-4 text-white transition-opacity hover:opacity-90"
                >
                  <Send size={15} />
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="mt-16 select-none overflow-hidden" aria-hidden>
          <div className="text-outline whitespace-nowrap text-center font-display text-[18vw] font-bold leading-none tracking-tight transition-all duration-700 hover:text-violet-neon hover:[-webkit-text-stroke:0px] md:text-[15rem]">
            INFIX
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-ink-dim sm:flex-row">
          <span>© {new Date().getFullYear()} Infix Media. All rights reserved.</span>
          <span>Made with obsession at Mbaria Estate.</span>
        </div>
      </div>
    </footer>
  );
}
