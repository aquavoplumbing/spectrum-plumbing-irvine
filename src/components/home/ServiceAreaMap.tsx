"use client";

import React, { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { RotateCcw } from "lucide-react";
import { BUSINESS_PHONE } from "@/config/business";

interface MapLocation {
  id: string;
  name: string;
  coords: [number, number];
  zipCodes: string;
  description: string;
  href?: string;
}

const DEFAULT_CENTER: [number, number] = [33.676, -117.795];
const DEFAULT_ZOOM = 12;

const SERVICE_MAP_LOCATIONS: MapLocation[] = [
  {
    id: "woodbridge",
    name: "Woodbridge",
    coords: [33.6795, -117.795],
    zipCodes: "92604, 92614",
    description: "Lakeside master-planned community • Copper repiping & water heaters",
    href: "/service-areas/woodbridge",
  },
  {
    id: "turtle-rock",
    name: "Turtle Rock",
    coords: [33.6395, -117.813],
    zipCodes: "92603, 92612",
    description: "Hillside custom estates • Slab leak detection & pressure regulation",
    href: "/service-areas/turtle-rock",
  },
  {
    id: "northwood",
    name: "Northwood",
    coords: [33.7042, -117.7689],
    zipCodes: "92620",
    description: "Tree-lined residential tracts • Sewer hydro-jetting & drain repair",
    href: "/service-areas/northwood",
  },
  {
    id: "westpark",
    name: "Westpark",
    coords: [33.6812, -117.8261],
    zipCodes: "92606, 92614",
    description: "Mediterranean villas & townhomes • PRV calibration & water softeners",
    href: "/service-areas/westpark",
  },
  {
    id: "university-park",
    name: "University Park",
    coords: [33.6548, -117.8256],
    zipCodes: "92612",
    description: "Original Irvine master-plan homes • Pipe inspections & repiping",
    href: "/service-areas/university-park",
  },
  {
    id: "portola-springs",
    name: "Portola Springs",
    coords: [33.6948, -117.7119],
    zipCodes: "92618",
    description: "Foothill newer construction • Tankless water heaters & PEX systems",
    href: "/service-areas/portola-springs",
  },
  {
    id: "great-park",
    name: "Great Park Neighborhoods",
    coords: [33.6716, -117.7435],
    zipCodes: "92618",
    description: "Modern smart homes • Whole-home filtration & leak sensors",
    href: "/service-areas/great-park",
  },
  {
    id: "orchard-hills",
    name: "Orchard Hills",
    coords: [33.7224, -117.7478],
    zipCodes: "92602",
    description: "Gated foothill estates • High-capacity water heating & multi-bath lines",
    href: "/service-areas/orchard-hills",
  },
  {
    id: "quail-hill",
    name: "Quail Hill",
    coords: [33.6524, -117.7779],
    zipCodes: "92603",
    description: "South Irvine enclave • Multi-level drainage & pressure management",
    href: "/service-areas/quail-hill",
  },
  {
    id: "cypress-village",
    name: "Cypress Village",
    coords: [33.6939, -117.7495],
    zipCodes: "92618, 92620",
    description: "Central Irvine village • Tankless descaling & valve maintenance",
    href: "/service-areas/cypress-village",
  },
  {
    id: "irvine-spectrum",
    name: "Irvine Spectrum Hub",
    coords: [33.6508, -117.744],
    zipCodes: "92618",
    description: "100 Spectrum Center Dr • Central Irvine dispatch hub",
  },
  {
    id: "tustin",
    name: "Tustin",
    coords: [33.7458, -117.8262],
    zipCodes: "92780, 92782",
    description: "Adjacent Orange County coverage • Same-day residential & commercial service",
  },
  {
    id: "costa-mesa",
    name: "Costa Mesa",
    coords: [33.6411, -117.9187],
    zipCodes: "92626, 92627",
    description: "Adjacent Orange County coverage • 24/7 plumbing dispatch",
  },
  {
    id: "newport-coast",
    name: "Newport Coast",
    coords: [33.6003, -117.8342],
    zipCodes: "92657",
    description: "Adjacent coastal estates • Custom fixture & pressure service",
  },
];

function createBluePinIcon() {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 42" width="28" height="36">
      <path d="M16 1C7.716 1 1 7.716 1 16c0 10.5 13.5 24.2 14.1 24.8a1.25 1.25 0 0 0 1.8 0C17.5 40.2 31 26.5 31 16 31 7.716 24.284 1 16 1z" fill="#0B74DE" stroke="#063B75" stroke-width="1.5"/>
      <circle cx="16" cy="15.5" r="5" fill="#FFFFFF"/>
    </svg>
  `;
  return L.divIcon({
    html: svg,
    className: "spectrum-map-pin",
    iconSize: [28, 36],
    iconAnchor: [14, 36],
    popupAnchor: [0, -34],
  });
}

export function ServiceAreaMap() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      center: DEFAULT_CENTER,
      zoom: DEFAULT_ZOOM,
      zoomControl: false,
      scrollWheelZoom: false,
    });

    mapRef.current = map;

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 18,
    }).addTo(map);

    L.control.zoom({ position: "bottomright" }).addTo(map);

    // Dashed service radius circle covering Irvine & adjacent OC communities
    L.circle([33.675, -117.81], {
      radius: 13500,
      color: "#168DFF",
      weight: 2.5,
      dashArray: "8 8",
      fillColor: "#38BDF8",
      fillOpacity: 0.06,
    }).addTo(map);

    const pinIcon = createBluePinIcon();

    SERVICE_MAP_LOCATIONS.forEach((loc) => {
      const linkHtml = loc.href
        ? `<a href="${loc.href}" style="display:inline-block;margin-top:6px;font-size:12px;font-weight:700;color:#087BDB;text-decoration:none;">View ${loc.name} Hub &rarr;</a>`
        : `<a href="${BUSINESS_PHONE.href}" style="display:inline-block;margin-top:6px;font-size:12px;font-weight:700;color:#087BDB;text-decoration:none;">Call ${BUSINESS_PHONE.display} &rarr;</a>`;

      const popupHtml = `
        <div style="min-width:190px;font-family:system-ui,-apple-system,sans-serif;">
          <div style="font-weight:800;font-size:14px;color:#0F172A;margin-bottom:2px;">${loc.name}</div>
          <div style="font-size:11px;font-weight:700;color:#168DFF;margin-bottom:4px;">ZIP: ${loc.zipCodes}</div>
          <div style="font-size:12px;color:#475569;line-height:1.4;">${loc.description}</div>
          ${linkHtml}
        </div>
      `;

      L.marker(loc.coords, { icon: pinIcon })
        .addTo(map)
        .bindPopup(popupHtml);
    });

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  const handleResetView = () => {
    if (mapRef.current) {
      mapRef.current.setView(DEFAULT_CENTER, DEFAULT_ZOOM, { animate: true });
    }
  };

  return (
    <div className="rounded-3xl overflow-hidden border border-slate-200 shadow-2xl bg-white">
      {/* Dark Navy Top Header Bar */}
      <div className="bg-gradient-to-r from-[#030C17] via-[#051426] to-[#09223D] text-white px-4 sm:px-6 py-3.5 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse flex-shrink-0" />
          <span className="text-sm sm:text-base font-bold font-heading tracking-tight truncate">
            Irvine &amp; Orange County Service Radius
          </span>
        </div>

        <button
          type="button"
          onClick={handleResetView}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-bold text-white transition-colors cursor-pointer flex-shrink-0"
        >
          <span>Reset View</span>
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Interactive Leaflet Map Viewport */}
      <div
        ref={containerRef}
        className="w-full h-[380px] sm:h-[460px] relative z-0 bg-slate-100"
        aria-label="Interactive service area map showing Irvine neighborhoods and adjacent Orange County communities"
      />

      {/* Footer Legend Bar */}
      <div className="bg-slate-50 border-t border-slate-200 px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
        <div className="flex items-center gap-2">
          <span
            className="inline-block w-3 h-3 rounded-full bg-[#0B74DE] border border-[#063B75] flex-shrink-0"
            aria-hidden="true"
          />
          <span>
            Blue pins indicate active plumber coverage across all 10 Irvine neighborhoods &amp; adjacent OC communities
          </span>
        </div>
        <span className="text-[11px] font-semibold text-slate-500">
          Click any pin for ZIP codes &amp; details
        </span>
      </div>
    </div>
  );
}
