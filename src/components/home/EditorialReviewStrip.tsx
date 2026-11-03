import React from "react";
import Link from "next/link";
import { ShieldCheck, BookOpen, UserCheck, PhoneCall, ArrowRight } from "lucide-react";
import { BUSINESS_PHONE } from "@/config/business";

export function EditorialReviewStrip() {
  return (
    <section
      aria-label="Editorial Standards and Technical Review"
      className="py-10 bg-slate-900 border-y border-slate-800 text-white relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6 p-6 sm:p-8 rounded-3xl bg-slate-950/70 border border-slate-800 shadow-xl backdrop-blur-md">
          
          {/* Left: E-E-A-T Verification & Author Credentials */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 max-w-3xl">
            <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center text-[#38BDF8] flex-shrink-0">
              <UserCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/80 text-cyan-300 text-[11px] font-bold uppercase tracking-wider mb-2 border border-cyan-500/30">
                <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
                <span>E-E-A-T Verified • Technical Accuracy</span>
              </div>
              <h3 className="text-base sm:text-lg font-bold font-heading text-white">
                Expert Technical Review &amp; Irvine Plumbing Standards
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-1 leading-relaxed">
                All plumbing diagnostic articles, emergency guides, and Irvine municipal infrastructure specifications are authored and reviewed by the{" "}
                <Link
                  href="/authors/spectrum-editorial-team/"
                  className="font-bold text-[#38BDF8] hover:underline"
                >
                  Spectrum Editorial &amp; Technical Team
                </Link>{" "}
                in accordance with our published{" "}
                <Link
                  href="/editorial-policy/"
                  className="font-bold text-[#38BDF8] hover:underline"
                >
                  Editorial Policy
                </Link>
                .
              </p>
            </div>
          </div>

          {/* Right: Explicit Direct Scheduling Notice */}
          <div className="w-full lg:w-auto flex flex-col sm:flex-row lg:flex-col items-center lg:items-end justify-between gap-3 pt-4 lg:pt-0 border-t lg:border-t-0 border-slate-800">
            <a
              href={BUSINESS_PHONE.href}
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-[#168DFF] to-[#087BDB] hover:from-[#38BDF8] hover:to-[#168DFF] text-white font-bold text-xs sm:text-sm shadow-lg shadow-[#168DFF]/30 transition-all w-full sm:w-auto text-center"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Call to Schedule Work • {BUSINESS_PHONE.display}</span>
            </a>
            <span className="text-[11px] text-slate-400 text-center lg:text-right">
              Direct master dispatch • Irvine, CA
            </span>
          </div>

        </div>
      </div>
    </section>
  );
}

