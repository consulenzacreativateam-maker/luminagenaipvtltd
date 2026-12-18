import type { Metadata } from "next";
import Link from "next/link";
import {
  BrainCircuit,
  Workflow,
  LineChart,
  Database,
  ArrowRight,
} from "lucide-react";
import { MotionSection } from "@/components/MotionSection";
import { COMPANY } from "@/lib/company";

export const metadata: Metadata = {
  title: "Solutions",
  description: `Explore enterprise AI, automation, and analytics solutions offered by ${COMPANY.name}.`,
  alternates: {
    canonical: "/solutions",
  },
};

const SOLUTIONS = [
  {
    icon: BrainCircuit,
    title: "Custom LLM & Knowledge Systems",
    description:
      "Retrieval-augmented generation (RAG), internal knowledge assistants, and domain-adapted language pipelines with strict citation and access controls.",
  },
  {
    icon: Workflow,
    title: "Process & Document Automation",
    description:
      "Automated document extraction, classification, and validation workflows that reduce manual review cycles and operational errors.",
  },
  {
    icon: LineChart,
    title: "Predictive & Operational Analytics",
    description:
      "Demand forecasting, anomaly detection, and decision-support dashboards tailored to your organization's key metrics.",
  },
  {
    icon: Database,
    title: "AI Data Infrastructure",
    description:
      "Clean, scalable data pipelines, evaluation harnesses, and monitoring frameworks that keep models accurate in production.",
  },
];

export default function SolutionsPage() {
  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <MotionSection className="max-w-3xl">
          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            AI Solutions Built for Production
          </h1>
          <p className="mt-4 text-lg text-slate-300">
            From strategy and architecture to deployment and monitoring,{" "}
            {COMPANY.name} delivers end-to-end AI capabilities.
          </p>
        </MotionSection>

        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {SOLUTIONS.map((sol, idx) => {
            const Icon = sol.icon;
            return (
              <MotionSection key={sol.title} delay={idx * 0.08}>
                <div className="h-full rounded-2xl border border-slate-800 bg-slate-900/60 p-8">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-500/10 text-sky-400 ring-1 ring-sky-500/20">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h2 className="mt-6 text-xl font-semibold text-white">
                    {sol.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">
                    {sol.description}
                  </p>
                </div>
              </MotionSection>
            );
          })}
        </div>

        <MotionSection className="mt-16 rounded-2xl border border-sky-500/20 bg-sky-500/5 p-8 sm:p-10">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-xl font-semibold text-white">
                Have a specific use case in mind?
              </h2>
              <p className="mt-2 text-sm text-slate-300">
                Discuss your requirements with our engineering team.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-lg bg-sky-500 px-5 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-400"
            >
              Contact Us
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </MotionSection>
      </div>
    </section>
  );
}
