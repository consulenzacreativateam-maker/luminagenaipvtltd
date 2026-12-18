import type { Metadata } from "next";
import { Shield, Target, Cpu } from "lucide-react";
import { MotionSection } from "@/components/MotionSection";
import { CompanyInfoSection } from "@/components/CompanyInfoSection";
import { COMPANY } from "@/lib/company";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${COMPANY.name}, our engineering philosophy, and our registered office in Ludhiana, Punjab, India.`,
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-slate-800/80 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <MotionSection className="max-w-3xl">
            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              About {COMPANY.name}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-slate-300">
              {COMPANY.name} is an artificial intelligence and software
              engineering company headquartered in Ludhiana, Punjab, India. We
              focus on turning complex data and operational workflows into
              dependable, production-grade software.
            </p>
          </MotionSection>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            <MotionSection delay={0.05}>
              <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
                <Target className="h-6 w-6 text-sky-400" />
                <h2 className="mt-4 text-lg font-semibold text-white">
                  Our Mission
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  To make applied artificial intelligence practical,
                  transparent, and accessible for growing and established
                  enterprises.
                </p>
              </div>
            </MotionSection>

            <MotionSection delay={0.1}>
              <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
                <Cpu className="h-6 w-6 text-sky-400" />
                <h2 className="mt-4 text-lg font-semibold text-white">
                  Engineering Rigor
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  We prioritize clean architecture, measurable accuracy, and
                  maintainable systems over hype.
                </p>
              </div>
            </MotionSection>

            <MotionSection delay={0.15}>
              <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
                <Shield className="h-6 w-6 text-sky-400" />
                <h2 className="mt-4 text-lg font-semibold text-white">
                  Data Stewardship
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  Client data privacy, compliance, and security are embedded
                  into every stage of our delivery lifecycle.
                </p>
              </div>
            </MotionSection>
          </div>
        </div>
      </section>

      <CompanyInfoSection />
    </>
  );
}
