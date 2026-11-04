"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ChevronDown,
  Search,
  PhoneCall,
  ArrowRight,
  ShieldAlert,
  Flame,
  Droplets,
  SearchCode,
  DollarSign,
  MapPin,
  Headphones,
  HelpCircle,
} from "lucide-react";
import { BUSINESS_PHONE } from "@/config/business";
import { CategorizedFAQ, FAQ_CATEGORIES } from "@/data/faqs";

export type { CategorizedFAQ };

export function FAQHubClient() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [openItems, setOpenItems] = useState<Record<string, boolean>>({});

  const toggleItem = (key: string) => {
    setOpenItems((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  // Filter categories and items based on search and active tab
  const filteredCategories = FAQ_CATEGORIES.map((cat) => {
    const matchesCategory = activeCategory === "all" || activeCategory === cat.categorySlug;
    if (!matchesCategory) return null;

    const filteredItems = cat.items.filter((item) => {
      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase();
      return (
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q) ||
        cat.category.toLowerCase().includes(q)
      );
    });

    if (filteredItems.length === 0) return null;

    return {
      ...cat,
      items: filteredItems,
    };
  }).filter(Boolean) as CategorizedFAQ[];

  return (
    <div className="space-y-12">
      {/* Search Input Bar */}
      <div className="max-w-2xl mx-auto relative">
        <label htmlFor="faq-search" className="sr-only">
          Search frequently asked plumbing questions
        </label>
        <div className="relative">
          <input
            id="faq-search"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search questions (e.g., slab leak, water heater, pricing, Woodbridge)..."
            className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white border border-slate-200 text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#168DFF]/40 focus:border-[#168DFF] shadow-sm transition-all"
          />
          <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
        </div>
      </div>

      {/* Category Pills Navigation with Smooth Touch Horizontal Scrolling */}
      <div className="w-full max-w-full min-w-0 overflow-x-auto no-scrollbar pb-3 pt-1 -mx-4 px-4 sm:mx-0 sm:px-0 flex items-center justify-start lg:justify-center gap-2 touch-scroll">
        <button
          type="button"
          onClick={() => setActiveCategory("all")}
          className={`flex-shrink-0 px-4 py-2.5 rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer select-none min-h-[40px] ${
            activeCategory === "all"
              ? "bg-[#09223D] text-white shadow-md border border-cyan-500/40"
              : "bg-white text-[#475569] hover:bg-slate-100 border border-slate-200"
          }`}
        >
          All Categories
        </button>

        {FAQ_CATEGORIES.map((cat) => (
          <button
            key={cat.categorySlug}
            type="button"
            onClick={() => setActiveCategory(cat.categorySlug)}
            className={`flex-shrink-0 px-4 py-2.5 rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer select-none min-h-[40px] ${
              activeCategory === cat.categorySlug
                ? "bg-[#09223D] text-white shadow-md border border-cyan-500/40"
                : "bg-white text-[#475569] hover:bg-slate-100 border border-slate-200"
            }`}
          >
            {cat.category}
          </button>
        ))}
      </div>

      {/* FAQ Groups Accordion */}
      {filteredCategories.length === 0 ? (
        <div className="text-center py-16 p-8 rounded-3xl bg-white border border-slate-200">
          <HelpCircle className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <h3 className="text-lg font-bold font-heading text-[#0F172A] mb-1">
            No Matching Questions Found
          </h3>
          <p className="text-xs sm:text-sm text-[#64748B] max-w-md mx-auto mb-6">
            We could not find an answer matching &ldquo;{searchQuery}&rdquo;. Call (949) 539-8503 to discuss your question directly.
          </p>
          <a
            href={BUSINESS_PHONE.href}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#087BDB] text-white font-bold text-xs shadow-md hover:bg-[#076EBE] transition-colors"
          >
            <PhoneCall className="w-4 h-4" />
            <span>Call {BUSINESS_PHONE.display}</span>
          </a>
        </div>
      ) : (
        <div className="space-y-10">
          {filteredCategories.map((group) => (
            <div key={group.categorySlug} className="space-y-4">
              <div className="flex items-center gap-2.5 pb-2 border-b border-slate-200">
                <span className="w-2 h-2 rounded-full bg-[#168DFF]" />
                <h2 className="text-xl font-bold font-heading text-[#0F172A]">
                  {group.category}
                </h2>
              </div>

              <div className="space-y-3">
                {group.items.map((item, idx) => {
                  const itemKey = `${group.categorySlug}-${idx}`;
                  const isOpen = openItems[itemKey] ?? false;

                  return (
                    <div
                      key={itemKey}
                      className="rounded-2xl bg-white border border-slate-200/90 overflow-hidden transition-all duration-200 shadow-xs hover:border-[#168DFF]/40"
                    >
                      <button
                        type="button"
                        onClick={() => toggleItem(itemKey)}
                        aria-expanded={isOpen}
                        className="w-full p-5 sm:p-6 text-left flex items-start justify-between gap-4 cursor-pointer focus:outline-none"
                      >
                        <span className="text-sm sm:text-base font-bold font-heading text-[#0F172A]">
                          {item.question}
                        </span>
                        <ChevronDown
                          className={`w-5 h-5 text-[#087BDB] flex-shrink-0 transition-transform duration-300 mt-0.5 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      {isOpen && (
                        <div className="px-5 sm:px-6 pb-6 pt-1 text-xs sm:text-sm text-[#475569] leading-relaxed border-t border-slate-100 space-y-3">
                          <p>{item.answer}</p>
                          {item.serviceLink && (
                            <div className="pt-2">
                              <Link
                                href={item.serviceLink.href}
                                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#087BDB] hover:text-[#168DFF] transition-colors"
                              >
                                <span>{item.serviceLink.title}</span>
                                <ArrowRight className="w-3.5 h-3.5" />
                              </Link>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
