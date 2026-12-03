"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Phone, Sparkles, Gauge, CheckCircle2, Layers } from "lucide-react";
import { BUSINESS_PHONE } from "@/config/business";
import { PhoneCTA } from "@/components/shared/PhoneCTA";

const SHOWCASE_TABS = [
  {
    id: "infrastructure",
    label: "3D Pipes",
    image: "/images/hero-pipes-3d.jpg",
    alt: "Precision 3D plumbing manifold with illuminated flowing water and pressure calibration",
    badge: "3D Pipeline Analysis",
    caption: "High-spec copper manifolds & flow calibration",
    telemetry: "72 PSI • Optimal Supply",
  },
  {
    id: "leak-detection",
    label: "Sonar Scan",
    image: "/images/leak-detection-acoustic.jpg",
    alt: "Licensed technician performing non-invasive acoustic slab leak detection in an upscale home",
    badge: "Acoustic Sonar Detection",
    caption: "Acoustic frequency sonar for slab leaks",
    telemetry: "99.8% Leak Precision",
  },
  {
    id: "tankless",
    label: "Tankless",
    image: "/images/tankless-water-heater.jpg",
    alt: "Modern high-efficiency tankless water heater installation in Irvine garage",
    badge: "Tankless System Setup",
    caption: "Descaling flushes & high-output gas lines",
    telemetry: "Instant Hot Water Flow",
  },
];

export function PipelineShowcaseSection() {
  const [activeTab, setActiveTab] = useState(0);
  const current = SHOWCASE_TABS[activeTab];

  return (
    <section
      id="diagnostic-showcase"
      className="py-20 md:py-24 bg-gradient-to-b from-[#030C17] via-[#051426] to-[#09223D] text-white relative overflow-hidden border-y border-cyan-500/15"
    >
      {/* Subtle 3D Grid & Volumetric Lighting */}
      <div className="absolute inset-0 bg-[radial-gradient(#38BDF8_1px,transparent_1px)] [background-size:32px_32px] opacity-[0.06] pointer-events-none" />
      <div className="absolute -top-24 right-1/4 w-[600px] h-[600px] bg-[#087BDB]/20 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute -bottom-24 left-10 w-[500px] h-[500px] bg-[#38BDF8]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Diagnostic & Engineering Overview */}
          <div className="lg:col-span-6 flex flex-col items-start text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#09223D]/90 border border-[#38BDF8]/35 text-[#38BDF8] text-xs font-bold uppercase tracking-wider mb-5">
              <Layers className="w-3.5 h-3.5" />
              <span>Precision Diagnostics &amp; System Upgrades</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-white leading-tight mb-5">
              Engineered Plumbing for{" "}
              <span className="gradient-text-electric">
                Irvine Slab Foundations &amp; Water Pressure
              </span>
            </h2>

            <p className="text-base text-[#CBD5E1] leading-relaxed mb-7">
              Irvine homes face unique infrastructure demands—from post-tension
              concrete slabs and high municipal water pressure to hard IRWD
              mineral levels. Explore how our independent plumbing specialists
              diagnose and calibrate residential and commercial systems.
            </p>

            <div className="space-y-3.5 mb-8 w-full">
              <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-white/[0.04] border border-white/10">
                <CheckCircle2 className="w-5 h-5 text-[#38BDF8] flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-bold text-white">
                    Type L Copper Manifolds &amp; PRV Calibration
                  </p>
                  <p className="text-xs text-[#94A3B8]">
                    Stabilize supply lines within the 55–75 PSI safe operating
                    window to prevent premature fixture wear.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-white/[0.04] border border-white/10">
                <CheckCircle2 className="w-5 h-5 text-[#38BDF8] flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-bold text-white">
                    Non-Invasive Acoustic Sonar Leak Detection
                  </p>
                  <p className="text-xs text-[#94A3B8]">
                    Pinpoint under-slab hot and cold line leaks accurately before
                    any concrete or flooring is opened.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-white/[0.04] border border-white/10">
                <CheckCircle2 className="w-5 h-5 text-[#38BDF8] flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-bold text-white">
                    High-Efficiency Tankless &amp; Filtration Setups
                  </p>
                  <p className="text-xs text-[#94A3B8]">
                    Scale-protected tankless installations, annual descaling
                    flushes, and whole-home water conditioning.
                  </p>
                </div>
              </div>
            </div>

            <PhoneCTA
              placement="diagnostic_showcase_cta"
              label={`Speak With a Specialist • ${BUSINESS_PHONE.display}`}
              variant="hero"
              className="w-full sm:w-auto shadow-xl shadow-[#168DFF]/30 py-3.5 px-7 btn-3d"
              showIcon={true}
            />
          </div>

          {/* Right Column: Relocated Interactive 3D Pipeline Analysis Console */}
          <div className="lg:col-span-6 w-full">
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              <div className="relative rounded-3xl overflow-hidden glass-panel-dark border border-cyan-400/35 shadow-[0_25px_60px_-15px_rgba(8,123,219,0.45)] group card-sheen">
                {/* Top Interactive Tabs */}
                <div className="p-2.5 sm:p-3 bg-[#030C17]/95 border-b border-white/10 flex items-center justify-between backdrop-blur-xl z-20 relative gap-2">
                  <div className="hidden sm:flex items-center gap-2 min-w-0">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse flex-shrink-0" />
                    <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-300 truncate">
                      {current.badge}
                    </span>
                  </div>
                  <div className="sm:hidden flex items-center gap-1.5 flex-shrink-0">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-300">
                      Live
                    </span>
                  </div>

                  {/* Mode Switcher Tabs */}
                  <div className="flex items-center bg-[#09223D] p-1 rounded-xl border border-white/10 text-xs flex-shrink-0 gap-1">
                    {SHOWCASE_TABS.map((tab, idx) => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveTab(idx)}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                          activeTab === idx
                            ? "bg-gradient-to-r from-[#168DFF] to-[#087BDB] text-white shadow-md shadow-[#168DFF]/40"
                            : "text-[#94A3B8] hover:text-white hover:bg-white/5"
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Main Showcase Image Viewport */}
                <div className="relative h-[400px] xs:h-[440px] sm:h-[480px] w-full overflow-hidden bg-[#030C17]">
                  <Image
                    key={current.id}
                    src={current.image}
                    alt={current.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 550px"
                    className="object-cover transition-transform duration-700 group-hover:scale-105 animate-fade-in"
                  />
                  {/* Subtle Dark Vignette */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#030C17] via-[#030C17]/25 to-transparent pointer-events-none" />

                  {/* Top-Right Floating Telemetry Pill */}
                  <div className="absolute top-3.5 right-3.5 bg-[#051426]/90 border border-[#38BDF8]/40 backdrop-blur-md rounded-xl p-2.5 text-white shadow-2xl flex items-center gap-2.5 pointer-events-none z-10 animate-float-gentle">
                    <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-[#168DFF] to-[#38BDF8] text-white flex items-center justify-center shadow-md flex-shrink-0">
                      <Gauge className="w-3.5 h-3.5" />
                    </div>
                    <div className="text-left">
                      <p className="text-[9px] text-[#94A3B8] font-bold uppercase tracking-wider">
                        Telemetry
                      </p>
                      <p className="text-[11px] font-extrabold text-white">
                        {current.telemetry}
                      </p>
                    </div>
                  </div>

                  {/* Mid-Left Feature Micro-Badge */}
                  <div className="absolute bottom-24 left-3.5 bg-[#051426]/85 border border-cyan-400/30 backdrop-blur-md rounded-xl px-3 py-1.5 text-white shadow-xl flex items-center gap-2 pointer-events-none z-10">
                    <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
                    <span className="text-[11px] font-bold text-white tracking-wide">
                      {current.caption}
                    </span>
                  </div>

                  {/* Bottom Command Bar */}
                  <div className="absolute bottom-3.5 left-3.5 right-3.5 bg-[#09223D]/95 border border-[#38BDF8]/35 backdrop-blur-xl rounded-2xl p-3 text-white shadow-2xl flex items-center justify-between z-20 gap-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#168DFF] to-[#38BDF8] flex items-center justify-center text-white shadow-lg shadow-[#168DFF]/40 flex-shrink-0">
                        <Phone className="w-4.5 h-4.5 fill-current" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[10px] font-bold text-[#38BDF8] uppercase tracking-wider truncate">
                          Direct Irvine Service Line
                        </p>
                        <a
                          href={BUSINESS_PHONE.href}
                          className="text-sm sm:text-base font-extrabold text-white hover:text-[#38BDF8] transition-colors truncate block"
                        >
                          {BUSINESS_PHONE.display}
                        </a>
                      </div>
                    </div>

                    <a
                      href={BUSINESS_PHONE.href}
                      className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#168DFF] to-[#087BDB] hover:from-[#38BDF8] hover:to-[#168DFF] text-white text-xs font-bold shadow-lg shadow-[#168DFF]/30 transition-all btn-3d whitespace-nowrap flex-shrink-0 cursor-pointer"
                    >
                      Call Now
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
