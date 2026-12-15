import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';
import { useSeo } from '../hooks/useSeo';

export function NotFoundPage() {
  useSeo({
    title: 'Page Not Found | RajClimateBox',
    description: 'The page you requested was not found on RajClimateBox. Explore live weather and all 25 climate and environmental tools.',
    noindex: true,
  });

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-24 text-center space-y-6">
      <div className="w-14 h-14 mx-auto rounded-2xl bg-white dark:bg-[#102B37] border border-[#DFEBEB] dark:border-[#1E3F4F] flex items-center justify-center text-[#087F8C] dark:text-[#65C7A5]">
        <Compass className="w-7 h-7" aria-hidden="true" />
      </div>
      <div className="space-y-2">
        <p className="text-xs font-data font-semibold text-[#087F8C] dark:text-[#65C7A5]">404 · Route Not Found</p>
        <h1 className="text-3xl font-extrabold text-[#172C35] dark:text-[#EAF5F6]">
          We couldn’t find that climate page
        </h1>
        <p className="text-sm text-[#556B73] dark:text-[#9BB5BF]">
          The URL may have moved or been mistyped. Return to the homepage or browse all 25 RajClimateBox tools.
        </p>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#087F8C] hover:bg-[#066873] text-white text-sm font-semibold transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Home</span>
        </Link>
        <Link
          to="/all-tools"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[#DFEBEB] dark:border-[#1E3F4F] bg-white dark:bg-[#102B37] text-sm font-semibold text-[#172C35] dark:text-[#EAF5F6]"
        >
          <span>Browse All 25 Tools</span>
        </Link>
      </div>
    </div>
  );
}
