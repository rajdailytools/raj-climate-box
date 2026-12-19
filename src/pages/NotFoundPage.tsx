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
      <div className="w-14 h-14 mx-auto rounded-2xl bg-white dark:bg-[#12261E] border border-[#D2E7DC] dark:border-[#214034] flex items-center justify-center text-[#15803D] dark:text-[#84CC16]">
        <Compass className="w-7 h-7" aria-hidden="true" />
      </div>
      <div className="space-y-2">
        <p className="text-xs font-data font-semibold text-[#15803D] dark:text-[#84CC16]">404 · Route Not Found</p>
        <h1 className="text-3xl font-extrabold text-[#163326] dark:text-[#E8F4ED]">
          We couldn’t find that climate page
        </h1>
        <p className="text-sm text-[#4F6B5D] dark:text-[#9DB8A9]">
          The URL may have moved or been mistyped. Return to the homepage or browse all {TOOLS_CATALOG.length} RajClimateBox tools.
        </p>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white text-sm font-semibold transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Home</span>
        </Link>
        <Link
          to="/all-tools"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[#D2E7DC] dark:border-[#214034] bg-white dark:bg-[#12261E] text-sm font-semibold text-[#163326] dark:text-[#E8F4ED]"
        >
          <span>Browse All {TOOLS_CATALOG.length} Tools</span>
        </Link>
      </div>
    </div>
  );
}
