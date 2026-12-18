import Link from 'next/link';
import { siteConfig } from '@/config/site';
import { SERVICES } from '@/data/services';
import { CASE_STUDIES } from '@/data/case-studies';
import { INQUIRY_TEMPLATES } from '@/lib/mailto';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { MailtoButton } from '@/components/ui/MailtoButton';
import { HeroVisual } from '@/components/ui/HeroVisual';
import { ServiceIcon } from '@/components/ui/ServiceIcon';
import { EngagementFlowSvg } from '@/components/ui/EngagementFlowSvg';
import { ImpactChartsSvg } from '@/components/ui/ImpactChartsSvg';

const ENGAGEMENT_PHASES = [
  {
    step: '01',
    title: 'Architecture & Scoping',
    duration: '1–2 Weeks',
    description:
      'We audit your data flows, security boundaries, and target LLMs, delivering a fixed-scope technical blueprint and formal B2B statement of work.',
  },
  {
    step: '02',
    title: 'Production Implementation',
    duration: '4–8 Weeks',
    description:
      'Milestone-billed engineering sprints to build your LLM gateway, private RAG pipeline, or workflow automation with deterministic evals and audit logs.',
  },
  {
    step: '03',
    title: 'Managed AI Ops & SLA',
    duration: 'Ongoing Retainer',
    description:
      'Continuous model evaluation, guardrail tuning, cost telemetry, and priority engineering support under a predictable monthly B2B retainer.',
  },
];

const SECURITY_PILLARS = [
  {
    title: 'Zero Data Retention',
    detail: 'Upstream LLM API configurations strictly enforce zero-training and zero-retention enterprise endpoints.',
  },
  {
    title: 'Private VPC & RBAC',
    detail: 'Retrieval indexes and orchestration proxies deploy inside your cloud boundary with SSO-aligned access control.',
  },
  {
    title: 'Deterministic Guardrails',
    detail: 'Schema-validated JSON outputs, PII redaction middleware, and confidence-gated human-in-the-loop approvals.',
  },
  {
    title: 'Vendor-Neutral Routing',
    detail: 'No lock-in to a single model provider—route workloads across OpenAI, Anthropic, Gemini, and open-weights.',
  },
];

export default function HomePage() {
  const primaryInquiry = INQUIRY_TEMPLATES[0];
  const featuredCases = CASE_STUDIES.slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-zinc-950 bg-enterprise-grid text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <p className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/100/10 px-3.5 py-1 font-mono text-xs font-medium text-emerald-300">
              ENTERPRISE AI &amp; LLM ENGINEERING
            </p>
            <h1 className="mt-6 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              Production LLM Infrastructure Built for Enterprise Scale.
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-slate-300">
              {siteConfig.name} designs, integrates, and operates custom LLM API gateways,
              private RAG knowledge systems, and autonomous back-office workflows for B2B
              organizations—engineered for security, auditability, and measurable ROI.
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
              <MailtoButton
                label="Request a Technical Proposal"
                subject={primaryInquiry.subject}
                body={primaryInquiry.body}
                variant="primary"
              />
              <Link
                href="/case-studies"
                className="inline-flex items-center justify-center rounded-lg border border-slate-700 px-5 py-3 text-sm font-semibold text-slate-200 transition-colors hover:border-slate-500 hover:bg-slate-900 hover:text-white"
              >
                Explore Case Studies
              </Link>
            </div>
            <p className="mt-6 font-mono text-xs text-slate-400">
              Direct B2B Inquiries:{' '}
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-emerald-300 underline decoration-emerald-500/40 underline-offset-4 hover:text-emerald-200"
              >
                {siteConfig.email}
              </a>{' '}
              &bull; {siteConfig.operatingMode}
            </p>
          </div>
          <div className="lg:col-span-6">
            <HeroVisual />
          </div>
        </div>
      </section>

      {/* Core Capabilities */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="CORE CAPABILITIES"
          title="High-Reliability AI Systems, Not Prototypes"
          description="Every engagement is architected for production SLAs, strict data governance, and transparent unit economics."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {SERVICES.map((service) => (
            <div
              key={service.slug}
              className="flex flex-col justify-between rounded-2xl border border-zinc-800 bg-zinc-900/80 p-7 shadow-xs transition-shadow hover:shadow-md"
            >
              <div>
                <div className="flex items-center gap-4">
                  <ServiceIcon slug={service.slug} />
                  <p className="font-mono text-xs font-semibold tracking-[0.16em] text-emerald-600">
                    {service.eyebrow}
                  </p>
                </div>
                <h3 className="mt-4 text-xl font-semibold text-zinc-100">{service.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">{service.summary}</p>
                <ul className="mt-5 space-y-2 border-t border-zinc-800/80 pt-4 text-sm text-zinc-300">
                  {service.deliverables.slice(0, 3).map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500/100" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-6 pt-2">
                <Link
                  href={`/services#${service.slug}`}
                  className="text-sm font-semibold text-emerald-600 hover:text-emerald-500"
                >
                  View deliverables &amp; scope &rarr;
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* B2B Engagement & Invoicing Model */}
      <section className="border-y border-zinc-800 bg-zinc-900/80">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="COMMERCIAL MODEL"
            title="Structured for Enterprise Procurement"
            description="Clear statements of work, milestone-based delivery, and predictable monthly retainers designed for B2B finance and engineering teams."
          />

          <EngagementFlowSvg />

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {ENGAGEMENT_PHASES.map((phase) => (
              <div
                key={phase.step}
                className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-sm font-bold text-emerald-600">
                    PHASE {phase.step}
                  </span>
                  <span className="rounded-md bg-slate-200/80 px-2.5 py-0.5 font-mono text-xs font-medium text-zinc-300">
                    {phase.duration}
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-semibold text-zinc-100">{phase.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                  {phase.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Case Studies */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeader
            eyebrow="ARCHITECTURAL CASE STUDIES"
            title="Proven B2B Deployments"
            description="Representative enterprise architectures delivered across financial services, legal compliance, logistics, and B2B SaaS."
          />
          <Link
            href="/case-studies"
            className="shrink-0 text-sm font-semibold text-emerald-600 hover:text-emerald-500"
          >
            All 4 Case Studies &rarr;
          </Link>
        </div>

        <ImpactChartsSvg />

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {featuredCases.map((cs) => (
            <article
              key={cs.slug}
              className="flex flex-col justify-between rounded-2xl border border-zinc-800 bg-zinc-900/80 p-6 shadow-xs"
            >
              <div>
                <span className="inline-block rounded-md bg-emerald-500/10 px-2.5 py-1 font-mono text-xs font-semibold text-emerald-300">
                  {cs.industry}
                </span>
                <h3 className="mt-4 text-lg font-semibold text-zinc-100">{cs.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">{cs.challenge}</p>
              </div>
              <div className="mt-6 border-t border-zinc-800/80 pt-4">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  Key Outcome
                </p>
                <p className="mt-1 text-sm font-medium text-zinc-100">{cs.outcomes[0]}</p>
                <Link
                  href={`/case-studies#${cs.slug}`}
                  className="mt-4 inline-block text-sm font-semibold text-emerald-600 hover:text-emerald-500"
                >
                  Inspect blueprint &rarr;
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Security & Governance */}
      <section className="bg-zinc-950 text-white">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionHeader
                eyebrow="SECURITY & GOVERNANCE"
                title="Built for Compliance-Sensitive Teams"
                description="We treat LLM integration as core enterprise infrastructure—never as unmonitored external API calls."
                dark
              />
            </div>
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900">
                <img
                  src="/images/ai-gateway.jpg"
                  alt="Enterprise AI gateway infrastructure and optical data pathways"
                  className="h-52 w-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SECURITY_PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-xl border border-slate-800 bg-slate-900/60 p-6"
              >
                <h3 className="text-base font-semibold text-white">{pillar.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-400">{pillar.detail}</p>
              </div>
            ))}
          </div>

          <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-2xl border border-emerald-500/30 bg-emerald-950/30 p-8 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-xl font-semibold text-white">
                Ready to scope an enterprise AI engagement?
              </h3>
              <p className="mt-1.5 text-sm text-slate-300">
                Email our engineering desk directly at {siteConfig.email} for a formal proposal.
              </p>
            </div>
            <MailtoButton
              label="Email Engineering Desk"
              subject={primaryInquiry.subject}
              body={primaryInquiry.body}
              variant="primary"
              className="shrink-0"
            />
          </div>
        </div>
      </section>
    </>
  );
}
