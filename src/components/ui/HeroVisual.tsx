export function HeroVisual() {
  return (
    <div className="relative rounded-2xl border border-slate-800 bg-slate-900/80 p-5 shadow-2xl shadow-emerald-950/50 backdrop-blur-sm">
      <div className="mb-4 flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
          <span className="font-mono text-[11px] font-semibold tracking-wider text-slate-300">
            ENTERPRISE AI ARCHITECTURE
          </span>
        </div>
        <span className="rounded bg-emerald-500/100/15 px-2 py-0.5 font-mono text-[10px] text-emerald-300">
          ZERO RETENTION
        </span>
      </div>

      <svg
        role="img"
        aria-label="LUMINAGEN AI Enterprise AI Architecture showing Company Data connected through LUMINAGEN Gateway and Guardrails to AI Models and Business Outcomes"
        viewBox="0 0 520 340"
        className="h-auto w-full"
      >
        <defs>
          <linearGradient id="hero-glow" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#10b981" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.08" />
          </linearGradient>
          <marker
            id="hero-arrow"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="5"
            markerHeight="5"
            orient="auto"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#34d399" />
          </marker>
        </defs>

        {/* Subtle background panel */}
        <rect x="12" y="12" width="496" height="316" rx="14" fill="url(#hero-glow)" stroke="#1e293b" />

        {/* Left Column: Company Inputs */}
        <g>
          <text x="34" y="42" fill="#94a3b8" fontSize="10" fontFamily="ui-monospace, monospace" fontWeight="600">
            YOUR BUSINESS SYSTEMS
          </text>

          <rect x="32" y="56" width="136" height="58" rx="10" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
          <circle cx="52" cy="85" r="10" fill="#064e3b" />
          <path d="M48 85h8M52 81v8" stroke="#6ee7b7" strokeWidth="1.8" strokeLinecap="round" />
          <text x="70" y="81" fill="#f8fafc" fontSize="12" fontWeight="600">Documents</text>
          <text x="70" y="97" fill="#94a3b8" fontSize="10">PDFs, SOPs, Wikis</text>

          <rect x="32" y="132" width="136" height="58" rx="10" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
          <circle cx="52" cy="161" r="10" fill="#164e63" />
          <rect x="47" y="156" width="10" height="10" rx="2" stroke="#67e8f9" strokeWidth="1.6" fill="none" />
          <text x="70" y="157" fill="#f8fafc" fontSize="12" fontWeight="600">ERP &amp; CRM</text>
          <text x="70" y="173" fill="#94a3b8" fontSize="10">Invoices &amp; Tickets</text>

          <rect x="32" y="208" width="136" height="58" rx="10" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
          <circle cx="52" cy="237" r="10" fill="#1e293b" />
          <path d="M47 237l3 3 6-6" stroke="#34d399" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <text x="70" y="233" fill="#f8fafc" fontSize="12" fontWeight="600">Internal Apps</text>
          <text x="70" y="249" fill="#94a3b8" fontSize="10">APIs &amp; Teams</text>
        </g>

        {/* Arrows Left -> Center */}
        <line x1="170" y1="85" x2="204" y2="140" stroke="#10b981" strokeWidth="1.6" strokeDasharray="4 3" markerEnd="url(#hero-arrow)" />
        <line x1="170" y1="161" x2="204" y2="161" stroke="#10b981" strokeWidth="1.8" markerEnd="url(#hero-arrow)" />
        <line x1="170" y1="237" x2="204" y2="182" stroke="#10b981" strokeWidth="1.6" strokeDasharray="4 3" markerEnd="url(#hero-arrow)" />

        {/* Center Hub: Vexora Gateway */}
        <g>
          <rect x="208" y="82" width="134" height="158" rx="14" fill="#020617" stroke="#10b981" strokeWidth="2" />
          <rect x="208" y="82" width="134" height="28" rx="14" fill="#064e3b" />
          <text x="275" y="100" textAnchor="middle" fill="#d1fae5" fontSize="10" fontFamily="ui-monospace, monospace" fontWeight="700">
            LUMINAGEN CORE
          </text>

          <rect x="220" y="122" width="110" height="28" rx="6" fill="#0f172a" stroke="#334155" />
          <text x="275" y="140" textAnchor="middle" fill="#f8fafc" fontSize="11" fontWeight="600">PII Redaction</text>

          <rect x="220" y="158" width="110" height="28" rx="6" fill="#0f172a" stroke="#334155" />
          <text x="275" y="176" textAnchor="middle" fill="#f8fafc" fontSize="11" fontWeight="600">Private RAG</text>

          <rect x="220" y="194" width="110" height="28" rx="6" fill="#0f172a" stroke="#334155" />
          <text x="275" y="212" textAnchor="middle" fill="#f8fafc" fontSize="11" fontWeight="600">Cost &amp; SLA Guard</text>
        </g>

        {/* Arrows Center -> Right */}
        <line x1="344" y1="138" x2="376" y2="104" stroke="#22d3ee" strokeWidth="1.6" markerEnd="url(#hero-arrow)" />
        <line x1="344" y1="184" x2="376" y2="218" stroke="#22d3ee" strokeWidth="1.6" markerEnd="url(#hero-arrow)" />

        {/* Right Column: Models & Outcomes */}
        <g>
          <text x="380" y="42" fill="#94a3b8" fontSize="10" fontFamily="ui-monospace, monospace" fontWeight="600">
            OUTCOMES
          </text>

          <rect x="380" y="56" width="112" height="92" rx="10" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
          <text x="394" y="80" fill="#67e8f9" fontSize="10" fontFamily="ui-monospace, monospace" fontWeight="700">
            MULTI-MODEL
          </text>
          <text x="394" y="100" fill="#f8fafc" fontSize="12" fontWeight="600">GPT / Claude</text>
          <text x="394" y="116" fill="#f8fafc" fontSize="12" fontWeight="600">Gemini / Local</text>
          <text x="394" y="134" fill="#34d399" fontSize="10" fontFamily="ui-monospace, monospace">99.98% Failover</text>

          <rect x="380" y="170" width="112" height="96" rx="10" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
          <text x="394" y="194" fill="#6ee7b7" fontSize="10" fontFamily="ui-monospace, monospace" fontWeight="700">
            VERIFIED ROI
          </text>
          <text x="394" y="214" fill="#f8fafc" fontSize="12" fontWeight="600">Cited Answers</text>
          <text x="394" y="230" fill="#f8fafc" fontSize="12" fontWeight="600">Auto Invoices</text>
          <text x="394" y="250" fill="#94a3b8" fontSize="10" fontFamily="ui-monospace, monospace">Full Audit Log</text>
        </g>

        {/* Bottom Status Bar */}
        <rect x="32" y="284" width="460" height="28" rx="6" fill="#0f172a" stroke="#1e293b" />
        <circle cx="48" cy="298" r="4" fill="#34d399" />
        <text x="60" y="302" fill="#cbd5e1" fontSize="10.5" fontFamily="ui-monospace, monospace">
          Deployed inside your private cloud &bull; No training on company data
        </text>
      </svg>
    </div>
  );
}
