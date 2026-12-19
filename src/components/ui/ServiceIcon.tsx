export function ServiceIcon({ slug }: { slug: string }) {
  switch (slug) {
    case 'llm-api-gateways':
      return (
        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-200 bg-emerald-500/10 text-emerald-400">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="h-6 w-6" aria-hidden="true">
            <rect x="3" y="4" width="6" height="6" rx="1.5" />
            <rect x="15" y="4" width="6" height="6" rx="1.5" />
            <rect x="9" y="14" width="6" height="6" rx="1.5" />
            <path strokeLinecap="round" d="M6 10v2a2 2 0 002 2h8a2 2 0 002-2v-2M12 12v2" />
          </svg>
        </div>
      );
    case 'enterprise-rag':
      return (
        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-200 bg-cyan-500/15 text-cyan-400">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="h-6 w-6" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6.5C4 5.12 7.58 4 12 4s8 1.12 8 2.5S16.42 9 12 9 4 7.88 4 6.5z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 12c0 1.38 3.58 2.5 8 2.5s8-1.12 8-2.5" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6.5v11C4 18.88 7.58 20 12 20s8-1.12 8-2.5v-11" />
          </svg>
        </div>
      );
    case 'workflow-agents':
      return (
        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-200 bg-emerald-500/10 text-emerald-300">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="h-6 w-6" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l7 4v5c0 4.5-3 8.2-7 9.5C8 20.2 5 16.5 5 12V7l7-4z" />
          </svg>
        </div>
      );
    default:
      return (
        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-zinc-800 bg-slate-100 text-zinc-300">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="h-6 w-6" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 12h4l3-7 4 14 3-7h4" />
          </svg>
        </div>
      );
  }
}
