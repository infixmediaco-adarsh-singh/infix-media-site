import { useRef, type ReactNode, type MouseEvent } from 'react';
import { Link } from 'react-router-dom';

interface Props {
  children: ReactNode;
  to?: string;
  href?: string;
  variant?: 'primary' | 'outline';
  className?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
  disabled?: boolean;
}

export default function MagneticButton({
  children,
  to,
  href,
  variant = 'primary',
  className = '',
  onClick,
  type = 'button',
  disabled,
}: Props) {
  const ref = useRef<HTMLElement>(null);

  const onMove = (e: MouseEvent) => {
    const el = ref.current;
    if (!el || e.type === 'mouseleave') {
      el?.style.setProperty('--mx', '0px');
      el?.style.setProperty('--my', '0px');
      return;
    }
    const rect = el.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    el.style.setProperty('--mx', `${relX * 0.25}px`);
    el.style.setProperty('--my', `${relY * 0.25}px`);
  };

  const base =
    'group relative inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 font-display text-sm font-semibold transition-transform duration-300 ease-agency will-change-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60';
  const styles =
    variant === 'primary'
      ? 'bg-gradient-to-r from-violet-electric via-violet-neon to-magenta text-white shadow-[0_10px_40px_rgba(124,58,237,0.45)] hover:shadow-[0_14px_50px_rgba(232,121,249,0.5)]'
      : 'border border-white/20 text-white backdrop-blur-sm transition-colors hover:border-violet-neon/70 hover:bg-violet-electric/10';

  const style = {
    transform: 'translate(var(--mx, 0px), var(--my, 0px))',
  } as React.CSSProperties;

  if (to) {
    return (
      <Link
        to={to}
        ref={ref as never}
        className={`${base} ${styles} ${className}`}
        style={style}
        onMouseMove={onMove}
        onMouseLeave={onMove}
        onClick={onClick}
      >
        <span className="relative z-10 flex items-center gap-2">{children}</span>
      </Link>
    );
  }
  if (href) {
    return (
      <a
        href={href}
        ref={ref as never}
        className={`${base} ${styles} ${className}`}
        style={style}
        onMouseMove={onMove}
        onMouseLeave={onMove}
      >
        <span className="relative z-10 flex items-center gap-2">{children}</span>
      </a>
    );
  }
  return (
    <button
      type={type}
      disabled={disabled}
      ref={ref as never}
      className={`${base} ${styles} ${className}`}
      style={style}
      onMouseMove={onMove}
      onMouseLeave={onMove}
      onClick={onClick}
    >
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </button>
  );
}
