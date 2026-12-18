import { Building2, MapPin, Mail, Globe } from "lucide-react";
import { COMPANY } from "@/lib/company";

export function CompanyInfoSection() {
  return (
    <section
      aria-labelledby="company-info-heading"
      className="border-t border-slate-800/80 bg-slate-900/40 py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-8 sm:p-10">
          <div className="flex items-center gap-3 text-sky-400">
            <Building2 className="h-6 w-6" />
            <h2
              id="company-info-heading"
              className="text-xl font-semibold text-slate-50 sm:text-2xl"
            >
              Company Information
            </h2>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Legal Entity &amp; Registered Address
              </p>
              <address className="not-italic text-sm leading-relaxed text-slate-200">
                <span className="block font-semibold text-white">
                  {COMPANY.address.company}
                </span>
                <span className="mt-1 flex items-start gap-2 text-slate-300">
                  <MapPin className="mt-1 h-4 w-4 shrink-0 text-sky-400" />
                  <span>{COMPANY.address.street}</span>
                </span>
              </address>
            </div>

            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Official Channels
              </p>
              <div className="space-y-2.5 text-sm text-slate-300">
                <div className="flex items-center gap-2.5">
                  <Globe className="h-4 w-4 shrink-0 text-sky-400" />
                  <a
                    href={COMPANY.url}
                    className="hover:text-sky-400 transition-colors"
                  >
                    https://luminagenaipvtltd.com
                  </a>
                </div>
                <div className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-sky-400" />
                  <a
                    href={`mailto:${COMPANY.email}`}
                    className="hover:text-sky-400 transition-colors"
                  >
                    {COMPANY.email}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
