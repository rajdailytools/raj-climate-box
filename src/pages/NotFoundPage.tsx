import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';
import { useSeo } from '../hooks/useSeo';
import { TOOLS_CATALOG } from '../tools/toolsCatalog';

export function NotFoundPage() {
  useSeo({
    title: 'Page Not Found | RajClimateBox',
    description: `The page you requested was not found on RajClimateBox. Explore live weather and all ${TOOLS_CATALOG.length} climate and environmental tools.`,
    noindex: true,
  });

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-24 text-center space-y-6">
      <div className="w-16 h-16 mx-auto rounded-2xl bg-white/95 dark:bg-[#101B5C] border border-[#CBD5E1] dark:border-[#38BDF8]/30 shadow-lg flex items-center justify-center text-[#2563EB] dark:text-[#00E5FF]">
        <Compass className="w-8 h-8" aria-hidden="true" />
      </div>
      <div className="space-y-2">
        <p className="text-xs font-data font-bold uppercase tracking-wider text-[#2563EB] dark:text-[#00E5FF]">
          404 · Route Not Found
        </p>
        <h1 className="font-display text-3xl font-extrabold text-[#0F172A] dark:text-white">
          We couldn’t find that climate page
        </h1>
        <p className="text-sm text-[#475569] dark:text-[#CBD5E1]">
          The URL may have moved or been mistyped. Return to the homepage or browse all {TOOLS_CATALOG.length} RajClimateBox tools and educational guides.
        </p>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#2563EB] to-[#7C3AED] hover:brightness-110 text-white text-sm font-bold transition shadow-md"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Home</span>
        </Link>
        <Link
          to="/all-tools"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#CBD5E1] dark:border-[#38BDF8]/35 bg-white dark:bg-[#101B5C] text-sm font-bold text-[#0F172A] dark:text-white hover:border-[#2563EB] dark:hover:border-[#00E5FF]"
        >
          <span>Browse All {TOOLS_CATALOG.length} Tools</span>
        </Link>
        <Link
          to="/guides"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#CBD5E1] dark:border-[#38BDF8]/35 bg-white dark:bg-[#101B5C] text-sm font-bold text-[#0F172A] dark:text-white hover:border-[#2563EB] dark:hover:border-[#00E5FF]"
        >
          <span>Explore Guides</span>
        </Link>
      </div>
    </div>
  );
}
