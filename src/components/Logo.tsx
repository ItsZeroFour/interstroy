import Link from 'next/link';

export default function Logo({ className = '' }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label="ИнтерСтрой — на главную"
      className={`group inline-flex items-center gap-2.5 ${className}`}
    >
      <span className="inline-flex h-9 w-9 items-center justify-center" aria-hidden="true">
        <svg viewBox="0 0 40 40" className="h-9 w-9" fill="none">
          <rect x="3" y="18" width="9" height="19" fill="#0A0A0A" />
          <rect x="15.5" y="9" width="9" height="28" fill="#0A0A0A" />
          <rect x="28" y="14" width="9" height="23" fill="#0A0A0A" />
          <rect x="15.5" y="3" width="9" height="3.5" fill="#0A0A0A" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[19px] font-extrabold tracking-tightest text-ink">
          ИнтерСтрой
        </span>
        <span className="mt-0.5 text-[9px] font-medium uppercase tracking-widest2 text-ink-faint">
          Застройщик · Крым
        </span>
      </span>
    </Link>
  );
}
