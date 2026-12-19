export function ModelEcosystemSvg() {
  const providers = [
    { name: 'OpenAI', sub: 'GPT-4o / o-series' },
    { name: 'Anthropic', sub: 'Claude Sonnet / Opus' },
    { name: 'Google', sub: 'Gemini Enterprise' },
    { name: 'Open-Weights', sub: 'Llama / Qwen VPC' },
  ];

  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-900/80 p-6 shadow-xs">
      <div className="flex flex-col justify-between gap-2 border-b border-zinc-800/80 pb-4 sm:flex-row sm:items-center">
        <div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-emerald-600">
            VENDOR-NEUTRAL ROUTING MATRIX
          </p>
          <h3 className="mt-1 text-lg font-semibold text-zinc-100">
            Zero Lock-In Across Foundation Models
          </h3>
        </div>
        <span className="font-mono text-xs text-slate-500">1 Unified Enterprise API</span>
      </div>

      <svg
        role="img"
        aria-label="Vendor-neutral abstraction connecting enterprise applications to OpenAI, Anthropic, Google Gemini, and Open-Weights models"
        viewBox="0 0 760 150"
        className="mt-5 h-auto w-full"
      >
        <rect x="16" y="42" width="160" height="66" rx="12" fill="#0f172a" stroke="#334155" />
        <text x="96" y="72" textAnchor="middle" fill="#f8fafc" fontSize="13" fontWeight="600">
          Your Applications
        </text>
        <text x="96" y="92" textAnchor="middle" fill="#94a3b8" fontSize="10.5" fontFamily="ui-monospace, monospace">
          ERP / CRM / Internal
        </text>

        <line x1="178" y1="75" x2="236" y2="75" stroke="#10b981" strokeWidth="2" />

        <rect x="238" y="28" width="176" height="94" rx="14" fill="#312e81" stroke="#10b981" strokeWidth="2" />
        <text x="326" y="62" textAnchor="middle" fill="#fff" fontSize="13.5" fontWeight="700">
          LUMINAGEN AI Abstraction
        </text>
        <text x="326" y="82" textAnchor="middle" fill="#c7d2fe" fontSize="10.5" fontFamily="ui-monospace, monospace">
          Fallback + Eval + PII
        </text>
        <text x="326" y="100" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontFamily="ui-monospace, monospace">
          Zero-Retention Policy
        </text>

        {providers.map((p, idx) => {
          const y = 8 + idx * 35;
          return (
            <g key={p.name}>
              <line x1="416" y1="75" x2="486" y2={y + 14} stroke="#34d399" strokeWidth="1.5" />
              <rect x="490" y={y} width="250" height="28" rx="7" fill="#f8fafc" stroke="#cbd5e1" />
              <text x="506" y={y + 18} fill="#0f172a" fontSize="11.5" fontWeight="600">
                {p.name}
              </text>
              <text
                x="724"
                y={y + 18}
                textAnchor="end"
                fill="#64748b"
                fontSize="10.5"
                fontFamily="ui-monospace, monospace"
              >
                {p.sub}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
