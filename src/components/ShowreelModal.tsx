import { useState, type AnchorHTMLAttributes, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Play, X } from 'lucide-react';

export function ShowreelModal() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="group inline-flex items-center gap-3"
        aria-label="Watch showreel"
      >
        <span className="relative flex h-14 w-14 items-center justify-center rounded-full border border-white/25 transition-all duration-300 group-hover:border-violet-neon group-hover:bg-violet-electric/20">
          <span className="pulse-dot absolute inset-0 rounded-full bg-violet-neon/30" />
          <Play size={18} className="ml-0.5 text-white" fill="currentColor" />
        </span>
        <span className="font-display text-sm font-semibold tracking-wide text-white">
          Watch Showreel
        </span>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[92] flex items-center justify-center bg-midnight/90 p-4 backdrop-blur-md"
          onClick={() => setOpen(false)}
          role="dialog"
          aria-label="Showreel video"
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-midnight-soft"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setOpen(false)}
              className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
              aria-label="Close showreel"
            >
              <X size={18} />
            </button>
            <div className="aspect-video w-full">
              <iframe
                className="h-full w-full"
                src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1&rel=0"
                title="Infix Media showreel"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}

interface TileProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
  children: ReactNode;
}

export function CursorLink({ to, children, ...rest }: TileProps) {
  return (
    <Link to={to} data-cursor="VIEW" {...rest}>
      {children}
    </Link>
  );
}
