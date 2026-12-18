import type { Metadata } from "next";
import { MapPin, Mail, Globe } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { MotionSection } from "@/components/MotionSection";
import { COMPANY } from "@/lib/company";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Contact ${COMPANY.name} at our Ludhiana, Punjab, India office or send us a message online.`,
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <MotionSection className="max-w-2xl">
          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Contact Us
          </h1>
          <p className="mt-4 text-lg text-slate-300">
            Reach out to {COMPANY.name} for enterprise AI consulting, custom
            engineering, or partnership inquiries.
          </p>
        </MotionSection>

        <div className="mt-12 grid gap-10 lg:grid-cols-5">
          <MotionSection className="lg:col-span-2 space-y-6">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-7">
              <h2 className="text-lg font-semibold text-white">
                Registered Office
              </h2>
              <address className="mt-4 not-italic space-y-4 text-sm text-slate-300">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-sky-400" />
                  <div>
                    <p className="font-semibold text-white">
                      {COMPANY.address.company}
                    </p>
                    <p className="mt-1 leading-relaxed">
                      {COMPANY.address.street}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 shrink-0 text-sky-400" />
                  <a
                    href={`mailto:${COMPANY.email}`}
                    className="hover:text-sky-400 transition-colors"
                  >
                    {COMPANY.email}
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  <Globe className="h-5 w-5 shrink-0 text-sky-400" />
                  <a
                    href={COMPANY.url}
                    className="hover:text-sky-400 transition-colors"
                  >
                    https://luminagenaipvtltd.com
                  </a>
                </div>
              </address>
            </div>
          </MotionSection>

          <MotionSection delay={0.1} className="lg:col-span-3">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-7 sm:p-8">
              <h2 className="text-lg font-semibold text-white">
                Send a Message
              </h2>
              <div className="mt-6">
                <ContactForm />
              </div>
            </div>
          </MotionSection>
        </div>
      </div>
    </section>
  );
}
