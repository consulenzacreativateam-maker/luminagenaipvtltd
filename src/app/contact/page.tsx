import type { Metadata } from 'next';
import { siteConfig } from '@/config/site';
import { INQUIRY_TEMPLATES } from '@/lib/mailto';
import { buildPageMetadata } from '@/lib/seo';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { MailtoButton } from '@/components/ui/MailtoButton';
import { CopyEmailButton } from '@/components/ui/CopyEmailButton';
import { ContactProposalForm } from '@/components/ui/ContactProposalForm';

export const metadata: Metadata = buildPageMetadata(
  'Contact & Procurement',
  `Contact ${siteConfig.name} directly at ${siteConfig.email} for B2B AI engineering proposals, LLM API integration scopes, and managed retainers.`,
  '/contact'
);

export default function ContactPage() {
  const address = siteConfig.registeredAddress?.trim();

  return (
    <>
      <section className="bg-zinc-950 bg-enterprise-grid py-16 text-white sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="CONTACT & PROCUREMENT"
            title="Start an Enterprise Engagement"
            description="We handle all technical scoping, proposals, and B2B onboarding directly via email—no sales bots or unmonitored web forms."
            dark
          />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/80 p-8 shadow-xs">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-600">
                OFFICIAL B2B INBOX
              </p>
              <a
                href={`mailto:${siteConfig.email}`}
                className="mt-2 block text-2xl font-semibold text-zinc-100 hover:text-emerald-600 sm:text-3xl"
              >
                {siteConfig.email}
              </a>
              <p className="mt-2 text-sm text-zinc-400">
                {siteConfig.operatingMode} &bull; Typical proposal response within 1 business day.
              </p>
              {address ? (
                <p className="mt-1 text-sm text-zinc-400">Registered Office: {address}</p>
              ) : null}
            </div>
            <CopyEmailButton email={siteConfig.email} />
          </div>
        </div>

        <div className="mt-10">
          <ContactProposalForm />
        </div>

        <div className="mt-12">
          <h2 className="text-xl font-semibold text-zinc-100">
            Pre-Formatted Email Templates
          </h2>
          <p className="mt-2 text-sm text-zinc-400">
            Select the template that matches your engagement. Clicking opens your default email
            client addressed to {siteConfig.email}.
          </p>

          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {INQUIRY_TEMPLATES.map((tpl) => (
              <div
                key={tpl.id}
                className="flex flex-col justify-between rounded-2xl border border-zinc-800 bg-zinc-900/80 p-6 shadow-xs"
              >
                <div>
                  <span className="inline-block rounded-md bg-emerald-500/10 px-2.5 py-1 font-mono text-xs font-semibold text-emerald-300">
                    {tpl.badge}
                  </span>
                  <h3 className="mt-4 text-lg font-semibold text-zinc-100">{tpl.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                    {tpl.description}
                  </p>
                </div>
                <div className="mt-6">
                  <MailtoButton
                    label="Open Email Draft"
                    subject={tpl.subject}
                    body={tpl.body}
                    variant="secondary"
                    className="w-full"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 rounded-2xl border border-zinc-800 bg-zinc-900/80 p-8 shadow-xs">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-600">
            B2B PROCUREMENT &amp; INVOICING
          </p>
          <h2 className="mt-2 text-xl font-semibold text-zinc-100">
            Commercial Onboarding Overview
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            <div>
              <h3 className="text-sm font-semibold text-zinc-100">1. Statement of Work (SOW)</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                Following your initial email, we schedule a technical scoping review and deliver a
                fixed-scope SOW outlining architecture deliverables, timelines, and acceptance criteria.
              </p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-zinc-100">2. Milestone &amp; Retainer Billing</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                Implementation sprints are billed against verified delivery milestones via corporate
                invoice; ongoing AI operations and SLA governance run on predictable monthly retainers.
              </p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-zinc-100">3. Response SLA</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                All procurement and engineering inquiries sent to {siteConfig.email} receive a
                response from a principal engineer within 1 business day.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
