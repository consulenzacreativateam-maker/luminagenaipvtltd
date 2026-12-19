import type { Metadata } from 'next';
import { CASE_STUDIES } from '@/data/case-studies';
import { buildPageMetadata } from '@/lib/seo';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ArchitectureDiagram } from '@/components/ui/ArchitectureDiagram';
import { CaseStudyMetricSvg } from '@/components/ui/CaseStudyMetricSvg';
import { MailtoButton } from '@/components/ui/MailtoButton';

export const metadata: Metadata = buildPageMetadata(
  'Case Studies & Architecture Blueprints',
  'Enterprise AI and LLM engineering case studies across FinTech, legal compliance, global logistics, and B2B SaaS.',
  '/case-studies'
);

export default function CaseStudiesPage() {
  return (
    <>
      <section className="bg-zinc-950 bg-enterprise-grid py-16 text-white sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="CASE STUDIES"
            title="Enterprise Architecture Blueprints"
            description="Representative B2B deployments illustrating how we solve latency, governance, retrieval accuracy, and LLM cost control in production."
            dark
          />
        </div>
      </section>

      <section className="mx-auto max-w-6xl space-y-14 px-4 py-16 sm:px-6 lg:px-8">
        {CASE_STUDIES.map((cs) => (
          <article
            key={cs.slug}
            id={cs.slug}
            className="scroll-mt-24 rounded-2xl border border-zinc-800 bg-zinc-900/80 p-8 shadow-xs sm:p-10"
          >
            <div className="flex flex-col justify-between gap-4 border-b border-zinc-800/80 pb-6 sm:flex-row sm:items-center">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-md bg-emerald-500/10 px-2.5 py-1 font-mono text-xs font-semibold text-emerald-300">
                    {cs.industry}
                  </span>
                  <span className="font-mono text-xs text-slate-500">
                    {cs.engagementType}
                  </span>
                </div>
                <h2 className="mt-3 text-2xl font-semibold text-zinc-100 sm:text-3xl">
                  {cs.title}
                </h2>
              </div>
              <MailtoButton
                label="Request Similar Architecture"
                subject={`Architecture Inquiry: ${cs.title}`}
                body={`Hello LUMINAGEN AI Team,\n\nWe would like to discuss an architecture similar to "${cs.title}" (${cs.industry}).\n\nCompany:\nTarget Use Case:\nTimeline:`}
                variant="secondary"
                className="shrink-0"
              />
            </div>

            <div className="mt-8 grid gap-8 lg:grid-cols-2">
              <div className="space-y-4">
                <div>
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Client Challenge
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">{cs.challenge}</p>
                </div>
                <div>
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Engineering Solution
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">{cs.solution}</p>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Measured Business Outcomes
                  </h3>
                  <ul className="mt-3 space-y-2.5 text-sm font-medium text-slate-800">
                    {cs.outcomes.map((outcome) => (
                      <li key={outcome} className="flex items-start gap-2.5">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500/100" />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Reference Stack
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {cs.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-zinc-800 bg-zinc-950 px-3 py-1 font-mono text-xs text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <CaseStudyMetricSvg diagramId={cs.diagramId} />
              </div>
            </div>

            <div className="mt-8">
              <ArchitectureDiagram diagramId={cs.diagramId} />
            </div>
          </article>
        ))}
      </section>
    </>
  );
}
