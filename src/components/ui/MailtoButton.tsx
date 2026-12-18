import { buildMailtoHref } from '@/lib/mailto';

interface MailtoButtonProps {
  label: string;
  subject: string;
  body: string;
  variant?: 'primary' | 'secondary' | 'outline';
  className?: string;
}

const VARIANT_STYLES: Record<NonNullable<MailtoButtonProps['variant']>, string> = {
  primary:
    'bg-emerald-500/100 text-white hover:bg-emerald-400 shadow-sm shadow-emerald-500/25 border border-emerald-400/30',
  secondary:
    'bg-slate-900 text-white hover:bg-slate-800 border border-slate-700',
  outline:
    'bg-transparent text-slate-100 hover:bg-slate-800/70 border border-slate-700 hover:border-slate-500',
};

export function MailtoButton({
  label,
  subject,
  body,
  variant = 'primary',
  className = '',
}: MailtoButtonProps) {
  const href = buildMailtoHref(subject, body);

  return (
    <a
      href={href}
      className={`inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 ${VARIANT_STYLES[variant]} ${className}`}
    >
      <span>{label}</span>
      <svg
        aria-hidden="true"
        viewBox="0 0 20 20"
        fill="currentColor"
        className="h-4 w-4 shrink-0"
      >
        <path
          fillRule="evenodd"
          d="M5.22 14.78a.75.75 0 001.06 0l7.22-7.22v5.69a.75.75 0 001.5 0v-7.5a.75.75 0 00-.75-.75h-7.5a.75.75 0 000 1.5h5.69l-7.22 7.22a.75.75 0 000 1.06z"
          clipRule="evenodd"
        />
      </svg>
    </a>
  );
}
