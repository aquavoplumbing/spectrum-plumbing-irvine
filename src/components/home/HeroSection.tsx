import React from "react";
import Image from "next/image";
import {
  ArrowRight,
  Gauge,
  Activity,
  Clock,
} from "lucide-react";
import { BUSINESS_PHONE } from "@/config/business";
import { PhoneCTA } from "@/components/shared/PhoneCTA";

export function HeroSection() {
  return (
    <section className="relative min-h-[680px] lg:min-h-[780px] flex items-center overflow-hidden bg-[#030C17] text-white pt-10 pb-16 lg:py-20 border-b border-cyan-500/15">
      {/* Full-Bleed Branded Hero Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-irvine-plumber.jpg"
          alt="Licensed Spectrum Plumbing Irvine specialist in a modern Irvine home"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[75%_center] lg:object-right"
        />
        {/* Responsive Gradient Scrims for Text Contrast & Smooth Edge Blending */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#030C17] via-[#030C17]/85 lg:via-[#030C17]/75 to-[#030C17]/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#030C17] via-transparent to-[#030C17]/40 lg:hidden" />
      </div>

      {/* Subtle Volumetric Theme Accents */}
      <div className="absolute -top-32 left-1/4 w-[600px] h-[600px] bg-[#087BDB]/20 rounded-full blur-[160px] pointer-events-none z-0" />
      <div className="absolute -bottom-24 left-10 w-[500px] h-[500px] bg-[#38BDF8]/10 rounded-full blur-[140px] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column: High-Impact Typography & Conversion */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Live Operational Beacon Pill */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#09223D]/90 border border-[#38BDF8]/40 text-[#38BDF8] text-xs font-bold uppercase tracking-wider mb-6 backdrop-blur-xl shadow-lg shadow-[#168DFF]/15">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400"></span>
              </span>
              <span className="tracking-widest">
                24/7 Local Plumber &amp; Plumbing Dispatch • Irvine, CA
              </span>
            </div>

            {/* Primary H1 Heading: Modern Geometric Outfit Typography */}
            <h1 className="hero-title font-extrabold font-heading text-white mb-6 drop-shadow-sm">
              Plumber in Irvine, CA —{" "}
              <span className="gradient-text-electric">
                24/7 Local Plumbing Services &amp; Repair
              </span>
            </h1>

            {/* Supporting Copy */}
            <p className="text-base sm:text-lg text-[#CBD5E1] leading-relaxed max-w-2xl mb-8 font-normal">
              Looking for a trusted licensed plumber near you in Irvine or Orange
              County? We connect homeowners and businesses 24/7 with independent
              plumbing contractors for same-day residential and commercial
              plumbing repair, installations, inspections, and urgent
              dispatch—from leak detection and repiping to drains and water
              heaters. Call {BUSINESS_PHONE.display} to connect immediately.
            </p>

            {/* Primary CTA & Secondary Interaction */}
            <div className="w-full sm:w-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-10">
              <PhoneCTA
                placement="hero_primary"
                label={`Call to Schedule • ${BUSINESS_PHONE.display}`}
                variant="hero"
                className="w-full sm:w-auto shadow-2xl shadow-[#168DFF]/40 hover:shadow-[#38BDF8]/60 text-lg py-4 px-8 btn-3d"
                showIcon={true}
                subtext="Call to Schedule Any Work • Zero Automated Phone Trees"
              />

              <a
                href="#problem-solver"
                className="inline-flex items-center justify-center gap-2 text-sm font-bold text-[#CBD5E1] hover:text-white py-3.5 px-6 rounded-2xl bg-[#051426]/80 hover:bg-[#09223D] border border-white/15 hover:border-cyan-400/40 transition-all group backdrop-blur-md"
              >
                <span>Diagnostic Symptom Scanner</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1 text-[#38BDF8]" />
              </a>
            </div>

            {/* 3 Sleek Holographic Glass Telemetry Badges */}
            <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-6 border-t border-slate-700/60">
              <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-[#051426]/75 border border-white/10 backdrop-blur-md shadow-sm hover:border-[#38BDF8]/40 transition-all">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#168DFF] to-[#38BDF8] text-white flex items-center justify-center flex-shrink-0 shadow-md shadow-[#168DFF]/30">
                  <Activity className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <p className="text-xs font-bold text-white">
                    Slab Leak &amp; Repipe
                  </p>
                  <p className="text-[11px] text-[#94A3B8]">
                    Acoustic Sonar Scan
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-[#051426]/75 border border-white/10 backdrop-blur-md shadow-sm hover:border-[#38BDF8]/40 transition-all">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#087BDB] to-[#38BDF8] text-white flex items-center justify-center flex-shrink-0 shadow-md shadow-[#087BDB]/30">
                  <Gauge className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <p className="text-xs font-bold text-white">
                    55–75 PSI Standard
                  </p>
                  <p className="text-[11px] text-[#94A3B8]">
                    IRWD PRV Calibrated
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-[#051426]/75 border border-white/10 backdrop-blur-md shadow-sm hover:border-[#38BDF8]/40 transition-all">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 text-white flex items-center justify-center flex-shrink-0 shadow-md shadow-emerald-500/30">
                  <Clock className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <p className="text-xs font-bold text-white">
                    Same-Day Dispatch
                  </p>
                  <p className="text-[11px] text-[#94A3B8]">
                    Local Plumber Near You
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Open viewport so the branded specialist in hero-irvine-plumber.jpg stays unobstructed */}
          <div className="hidden lg:block lg:col-span-5" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
