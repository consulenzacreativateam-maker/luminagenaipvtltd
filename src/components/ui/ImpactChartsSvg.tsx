export function ImpactChartsSvg() {
  return (
    <div className="mt-12 grid gap-6 lg:grid-cols-3">
      {/* Chart 1: API Cost Optimization */}
      <div className="rounded-2xl border border-zinc-800 bg-zinc-900/80 p-6 shadow-xs">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-400">
            COST TELEMETRY
          </span>
          <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 font-mono text-xs font-semibold text-emerald-300">
            -42% Spend
          </span>
        </div>
        <h3 className="mt-2 text-base font-semibold text-zinc-100">
          Tiered Gateway &amp; Semantic Cache
        </h3>
        <svg
          role="img"
          aria-label="Bar chart comparing unmanaged LLM API spend at 100% versus LUMINAGEN AI Gateway at 58%"
          viewBox="0 0 320 150"
          className="mt-4 h-auto w-full"
        >
          <line x1="20" y1="120" x2="300" y2="120" stroke="#e2e8f0" strokeWidth="1.5" />
          <line x1="20" y1="75" x2="300" y2="75" stroke="#f1f5f9" strokeDasharray="4 4" />
          <line x1="20" y1="30" x2="300" y2="30" stroke="#f1f5f9" strokeDasharray="4 4" />

          {/* Bar 1: Unmanaged */}
          <rect x="46" y="28" width="52" height="92" rx="6" fill="#cbd5e1" />
          <text x="72" y="20" textAnchor="middle" fill="#64748b" fontSize="11" fontFamily="ui-monospace, monospace" fontWeight="600">
            100%
          </text>
          <text x="72" y="138" textAnchor="middle" fill="#a1a1aa" fontSize="10.5">
            Direct Keys
          </text>

          {/* Bar 2: Routed */}
          <rect x="134" y="54" width="52" height="66" rx="6" fill="#34d399" />
          <text x="160" y="46" textAnchor="middle" fill="#059669" fontSize="11" fontFamily="ui-monospace, monospace" fontWeight="600">
            72%
          </text>
          <text x="160" y="138" textAnchor="middle" fill="#a1a1aa" fontSize="10.5">
            Tiered Router
          </text>

          {/* Bar 3: Cached + Routed */}
          <rect x="222" y="67" width="52" height="53" rx="6" fill="#059669" />
          <text x="248" y="59" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontFamily="ui-monospace, monospace" fontWeight="700">
            58%
          </text>
          <text x="248" y="138" textAnchor="middle" fill="#f4f4f5" fontSize="10.5" fontWeight="600">
            LUMINAGEN Core
          </text>
        </svg>
      </div>

      {/* Chart 2: Grounded Retrieval Accuracy */}
      <div className="rounded-2xl border border-zinc-800 bg-zinc-900/80 p-6 shadow-xs">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-cyan-400">
            EVALUATION BENCHMARK
          </span>
          <span className="rounded-full bg-cyan-500/15 px-2.5 py-0.5 font-mono text-xs font-semibold text-cyan-300">
            96%+ Grounded
          </span>
        </div>
        <h3 className="mt-2 text-base font-semibold text-zinc-100">
          Citation-Gated RAG Precision
        </h3>
        <svg
          role="img"
          aria-label="Area trend chart showing retrieval accuracy improving from 64% baseline to 96% with hybrid RAG and citation gating"
          viewBox="0 0 320 150"
          className="mt-4 h-auto w-full"
        >
          <defs>
            <linearGradient id="rag-area" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.02" />
            </linearGradient>
          </defs>
          <line x1="20" y1="120" x2="300" y2="120" stroke="#e2e8f0" strokeWidth="1.5" />
          <line x1="20" y1="70" x2="300" y2="70" stroke="#f1f5f9" strokeDasharray="4 4" />
          <line x1="20" y1="25" x2="300" y2="25" stroke="#f1f5f9" strokeDasharray="4 4" />

          <path
            d="M 36 92 L 120 68 L 204 42 L 284 26 L 284 120 L 36 120 Z"
            fill="url(#rag-area)"
          />
          <polyline
            fill="none"
            stroke="#0891b2"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            points="36,92 120,68 204,42 284,26"
          />

          <circle cx="36" cy="92" r="4.5" fill="#fff" stroke="#0891b2" strokeWidth="2" />
          <text x="36" y="138" textAnchor="middle" fill="#64748b" fontSize="10">Baseline</text>

          <circle cx="120" cy="68" r="4.5" fill="#fff" stroke="#0891b2" strokeWidth="2" />
          <text x="120" y="138" textAnchor="middle" fill="#64748b" fontSize="10">Chunking</text>

          <circle cx="204" cy="42" r="4.5" fill="#fff" stroke="#0891b2" strokeWidth="2" />
          <text x="204" y="138" textAnchor="middle" fill="#64748b" fontSize="10">Hybrid</text>

          <circle cx="284" cy="26" r="5" fill="#0891b2" />
          <text x="276" y="18" textAnchor="end" fill="#0e7490" fontSize="11" fontFamily="ui-monospace, monospace" fontWeight="700">
            96.4%
          </text>
          <text x="284" y="138" textAnchor="middle" fill="#0f172a" fontSize="10" fontWeight="600">Cited</text>
        </svg>
      </div>

      {/* Chart 3: Back-Office Throughput */}
      <div className="rounded-2xl border border-zinc-800 bg-zinc-900/80 p-6 shadow-xs">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
            OPERATIONS VELOCITY
          </span>
          <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 font-mono text-xs font-semibold text-emerald-300">
            4x Faster
          </span>
        </div>
        <h3 className="mt-2 text-base font-semibold text-zinc-100">
          Document &amp; Invoice Automation
        </h3>
        <svg
          role="img"
          aria-label="Horizontal comparison bars showing 85% straight-through processing and 99.98% gateway uptime"
          viewBox="0 0 320 150"
          className="mt-4 h-auto w-full"
        >
          {/* Metric 1 */}
          <text x="12" y="28" fill="#334155" fontSize="11.5" fontWeight="600">
            Straight-Through ERP Processing
          </text>
          <text x="308" y="28" textAnchor="end" fill="#059669" fontSize="11" fontFamily="ui-monospace, monospace" fontWeight="700">
            85%
          </text>
          <rect x="12" y="36" width="296" height="12" rx="6" fill="#e2e8f0" />
          <rect x="12" y="36" width="252" height="12" rx="6" fill="#10b981" />

          {/* Metric 2 */}
          <text x="12" y="76" fill="#334155" fontSize="11.5" fontWeight="600">
            Due-Diligence Review Speedup
          </text>
          <text x="308" y="76" textAnchor="end" fill="#059669" fontSize="11" fontFamily="ui-monospace, monospace" fontWeight="700">
            68%
          </text>
          <rect x="12" y="84" width="296" height="12" rx="6" fill="#e2e8f0" />
          <rect x="12" y="84" width="201" height="12" rx="6" fill="#10b981" />

          {/* Metric 3 */}
          <text x="12" y="124" fill="#334155" fontSize="11.5" fontWeight="600">
            Multi-Model Gateway Availability
          </text>
          <text x="308" y="124" textAnchor="end" fill="#0891b2" fontSize="11" fontFamily="ui-monospace, monospace" fontWeight="700">
            99.98%
          </text>
          <rect x="12" y="132" width="296" height="12" rx="6" fill="#e2e8f0" />
          <rect x="12" y="132" width="294" height="12" rx="6" fill="#06b6d4" />
        </svg>
      </div>
    </div>
  );
}
