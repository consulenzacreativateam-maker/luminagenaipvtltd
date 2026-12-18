export function EngagementFlowSvg() {
  return (
    <div className="mt-10 rounded-2xl border border-slate-200 bg-zinc-950 p-6 text-white">
      <div className="mb-4 flex items-center justify-between border-b border-slate-800 pb-3">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-emerald-400">
          HOW WE WORK WITH YOUR TEAM
        </span>
        <span className="font-mono text-[10px] text-slate-400">
          EMAIL &rarr; SOW &rarr; PRODUCTION
        </span>
      </div>

      <svg
        role="img"
        aria-label="Three-step B2B engagement flow from Email Scoping to Fixed-Scope Sprint to Managed Operations"
        viewBox="0 0 820 120"
        className="h-auto w-full"
      >
        <defs>
          <marker
            id="eng-arrow"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#818cf8" />
          </marker>
        </defs>

        <rect x="10" y="16" width="236" height="88" rx="12" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
        <text x="28" y="44" fill="#818cf8" fontSize="11" fontFamily="ui-monospace, monospace" fontWeight="700">01 // SCOPING</text>
        <text x="28" y="66" fill="#f8fafc" fontSize="14" fontWeight="600">Email &amp; Architecture Brief</text>
        <text x="28" y="86" fill="#94a3b8" fontSize="11">Fixed-scope SOW &amp; timeline</text>

        <line x1="252" y1="60" x2="284" y2="60" stroke="#818cf8" strokeWidth="2" markerEnd="url(#eng-arrow)" />

        <rect x="292" y="16" width="236" height="88" rx="12" fill="#0f172a" stroke="#6366f1" strokeWidth="1.5" />
        <text x="310" y="44" fill="#67e8f9" fontSize="11" fontFamily="ui-monospace, monospace" fontWeight="700">02 // BUILD</text>
        <text x="310" y="66" fill="#f8fafc" fontSize="14" fontWeight="600">Production AI Sprint</text>
        <text x="310" y="86" fill="#94a3b8" fontSize="11">Milestone-billed delivery</text>

        <line x1="534" y1="60" x2="566" y2="60" stroke="#22d3ee" strokeWidth="2" markerEnd="url(#eng-arrow)" />

        <rect x="574" y="16" width="236" height="88" rx="12" fill="#0f172a" stroke="#22d3ee" strokeWidth="1.5" />
        <text x="592" y="44" fill="#34d399" fontSize="11" fontFamily="ui-monospace, monospace" fontWeight="700">03 // OPERATE</text>
        <text x="592" y="66" fill="#f8fafc" fontSize="14" fontWeight="600">Managed SLA Retainer</text>
        <text x="592" y="86" fill="#94a3b8" fontSize="11">Evals, guardrails &amp; upgrades</text>
      </svg>
    </div>
  );
}
