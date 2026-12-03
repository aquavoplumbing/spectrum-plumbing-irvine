"use client";

import dynamic from "next/dynamic";

const DynamicServiceAreaMap = dynamic(
  () => import("./ServiceAreaMap").then((mod) => mod.ServiceAreaMap),
  {
    ssr: false,
    loading: () => (
      <div className="rounded-3xl overflow-hidden border border-slate-200 shadow-2xl bg-white">
        <div className="bg-[#051426] text-white px-6 py-3.5 text-sm font-bold">
          Loading Irvine &amp; Orange County Service Map...
        </div>
        <div className="h-[380px] sm:h-[460px] w-full bg-slate-100 animate-pulse" />
      </div>
    ),
  }
);

export function ServiceAreaMapWrapper() {
  return <DynamicServiceAreaMap />;
}
