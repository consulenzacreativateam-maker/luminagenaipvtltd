import Link from "next/link";
import {
  ArrowRight,
  BrainCircuit,
  LineChart,
  Workflow,
  ShieldCheck,
  Layers,
  Zap,
} from "lucide-react";
import { MotionSection } from "@/components/MotionSection";
import { CompanyInfoSection } from "@/components/CompanyInfoSection";
import { COMPANY } from "@/lib/company";

const CAPABILITIES = [
  {
    icon: BrainCircuit,
    title: "Enterprise AI Engineering",
    description:
      "Custom machine learning models and domain-tuned language systems designed for reliability, auditability, and production scale.",
  },
  {
    icon: Workflow,
    title: "Intelligent Automation",
    description:
      "End-to-end workflow orchestration that eliminates repetitive operational bottlenecks across finance, logistics, and customer operations.",
  },
  {
    icon: LineChart,
    title: "Predictive Analytics",
    description:
      "Forecasting pipelines and real-time decision intelligence that turn raw enterprise telemetry into measurable outcomes.",
  },
];

const PRINCIPLES = [
  {
    icon: ShieldCheck,
    title: "Security-First Architecture",
    description:
      "Strict data governance, role-based access, and zero-trust deployment patterns built for regulated industries.",
  },
  {
    icon: Layers,
    title: "Composable Systems",
    description:
      "Modular APIs and clean abstractions that integrate with your existing cloud and on-premise infrastructure.",
  },
  {
    icon: Zap,
    title: "Production Performance",
    description:
      "Low-latency inference and deterministic fallbacks engineered for mission-critical workloads.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-slate-800/80 bg-slate-950 py-20 sm:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-sky-500/15 via-slate-950 to-slate-950"
        />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <MotionSection className="max-w-3xl">
            <p className="inline-flex items-center rounded-full border border-sky-500/30 bg-sky-500/10 px-3.5 py-1 text-xs font-medium tracking-wide text-sky-300">
              {COMPANY.name}
            </p>
            <h1 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Applied Artificial Intelligence for{" "}
              <span className="text-sky-400">Modern Enterprises</span>
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-slate-300">
              {COMPANY.description} We partner with organizations to design,
              deploy, and operate dependable AI systems.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/solutions"
                className="inline-flex items-center gap-2 rounded-lg bg-sky-500 px-6 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-400"
              >
                Explore Solutions
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/70 px-6 py-3 text-sm font-semibold text-slate-100 transition-colors hover:border-slate-500 hover:bg-slate-800"
              >
                Contact Us
              </Link>
            </div>
          </MotionSection>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <MotionSection className="max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Core Capabilities
            </h2>
            <p className="mt-3 text-slate-400">
              Practical AI engineering focused on measurable business impact.
            </p>
          </MotionSection>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {CAPABILITIES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <MotionSection key={item.title} delay={idx * 0.08}>
                  <div className="h-full rounded-2xl border border-slate-800 bg-slate-900/60 p-7 transition-colors hover:border-sky-500/40">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-500/10 text-sky-400 ring-1 ring-sky-500/20">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-5 text-lg font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                      {item.description}
                    </p>
                  </div>
                </MotionSection>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-t border-slate-800/80 bg-slate-900/20 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <MotionSection className="max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Built for Dependability
            </h2>
            <p className="mt-3 text-slate-400">
              Every system we deliver is engineered with clear operational
              boundaries and long-term maintainability.
            </p>
          </MotionSection>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {PRINCIPLES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <MotionSection key={item.title} delay={idx * 0.08}>
                  <div className="rounded-xl border border-slate-800/90 bg-slate-950/70 p-6">
                    <Icon className="h-5 w-5 text-sky-400" />
                    <h3 className="mt-4 text-base font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                      {item.description}
                    </p>
                  </div>
                </MotionSection>
              );
            })}
          </div>
        </div>
      </section>

      <CompanyInfoSection />
    </>
  );
}
