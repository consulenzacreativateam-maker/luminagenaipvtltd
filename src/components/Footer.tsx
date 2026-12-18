import Link from "next/link";
import { MapPin, Mail, Globe } from "lucide-react";
import { COMPANY } from "@/lib/company";

export function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950 text-slate-400">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <h2 className="text-sm font-semibold tracking-wider text-slate-100">
              {COMPANY.name}
            </h2>
            <p className="mt-3 text-sm leading-relaxed">
              {COMPANY.description}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold tracking-wider text-slate-100">
              Navigation
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-sky-400 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/solutions" className="hover:text-sky-400 transition-colors">
                  Solutions
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-sky-400 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-sky-400 transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold tracking-wider text-slate-100">
              Registered Office
            </h3>
            <address className="mt-3 not-italic space-y-2.5 text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                <span>
                  <strong className="block font-medium text-slate-200">
                    {COMPANY.address.company}
                  </strong>
                  {COMPANY.address.street}
                </span>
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
              <div className="flex items-center gap-2.5">
                <Globe className="h-4 w-4 shrink-0 text-sky-400" />
                <a
                  href={COMPANY.url}
                  className="hover:text-sky-400 transition-colors"
                >
                  https://luminagenaipvtltd.com
                </a>
              </div>
            </address>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-800/80 pt-6 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} {COMPANY.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
