import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AlertCircle,
  BookOpen,
  ChevronDown,
  Database,
  FlaskConical,
  Heart,
  HelpCircle,
  ListChecks,
} from 'lucide-react';
import { getToolBySlug, TOOLS_CATALOG } from '../tools/toolsCatalog';
import { getPrimaryDisplayCategoryForTool } from '../data/displayCategories';
import { ToolRenderer } from '../tools/ToolRenderer';
import { ToolCard } from '../components/ToolCard';
import { ToolIcon } from '../components/ToolIcon';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { useSavedTools } from '../hooks/useSavedTools';
import { useSeo } from '../hooks/useSeo';
import { AdsterraBanner } from '../components/ads/AdsterraBanner';
import { NotFoundPage } from './NotFoundPage';

export function ToolPage() {
  const { slug } = useParams<{ slug: string }>();
  const tool = slug ? getToolBySlug(slug) : undefined;
  const primaryDisplayCat = tool ? getPrimaryDisplayCategoryForTool(tool.slug) : undefined;
  const { isSaved, toggleSaved } = useSavedTools();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const saved = tool ? isSaved(tool.slug) : false;

  const jsonLd = useMemo(() => {
    if (!tool) return undefined;
    const catPath = primaryDisplayCat ? primaryDisplayCat.path : '/all-tools';
    return [
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.rajclimatebox.online/' },
          { '@type': 'ListItem', position: 2, name: primaryDisplayCat?.name ?? tool.categoryLabel, item: `https://www.rajclimatebox.online${catPath}` },
          { '@type': 'ListItem', position: 3, name: tool.name, item: `https://www.rajclimatebox.online${tool.path}` },
        ],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: tool.name,
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'Web Browser',
        url: `https://www.rajclimatebox.online${tool.path}`,
        description: tool.seoDescription,
        publisher: {
          '@type': 'Organization',
          name: 'RajClimateBox — RajToolBox Network',
        },
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
      },
    ];
  }, [tool, primaryDisplayCat]);

  useSeo({
    title: tool ? tool.seoTitle : 'Tool Not Found | RajClimateBox',
    description: tool
      ? tool.seoDescription
      : 'The requested weather or climate tool could not be found on RajClimateBox.',
    canonicalPath: tool ? tool.path : '/all-tools',
    noindex: !tool,
    jsonLd,
  });

  if (!tool) {
    return <NotFoundPage />;
  }

  const relatedTools = tool.relatedSlugs
    .map((s) => TOOLS_CATALOG.find((t) => t.slug === s))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10">
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: primaryDisplayCat?.name ?? tool.categoryLabel, to: primaryDisplayCat?.path ?? '/all-tools' },
          { label: tool.name },
        ]}
      />

      {/* Tool Header */}
      <header className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center bg-gradient-to-br from-[#00E5FF] via-[#2563EB] to-[#8B5CF6] text-white shadow-[0_0_24px_rgba(0,229,255,0.35)] shrink-0">
              <ToolIcon name={tool.icon} className="w-7 h-7" />
            </div>
            <div className="space-y-1.5">
              <p className="text-xs font-bold text-[#2563EB] dark:text-[#00E5FF]">
                {primaryDisplayCat?.name ?? tool.categoryLabel} · {tool.dataNature}
              </p>
              <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A] dark:text-[#F8FAFF]">
                {tool.name}
              </h1>
            </div>
          </div>

          <button
            type="button"
            onClick={() => toggleSaved(tool.slug)}
            aria-label={saved ? `Remove ${tool.name} from saved tools` : `Save ${tool.name}`}
            className={`self-start inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-bold border transition-all cursor-pointer shrink-0 ${
              saved
                ? 'bg-rose-500/18 border-rose-400/70 text-rose-500 dark:text-rose-400 shadow'
                : 'bg-white/90 dark:bg-[#101B5C]/80 border-[#CBD5E1] dark:border-[#38BDF8]/30 text-[#0F172A] dark:text-white hover:border-rose-400'
            }`}
          >
            <Heart className="w-4 h-4" fill={saved ? 'currentColor' : 'none'} />
            <span>{saved ? 'Saved' : 'Save Tool'}</span>
          </button>
        </div>

        <p className="text-base leading-relaxed text-[#475569] dark:text-[#CBD5E1] max-w-3xl">
          {tool.intro}
        </p>
      </header>

      {/* Interactive Tool Workspace */}
      <section
        aria-label={`${tool.name} interactive calculator`}
        className="p-5 sm:p-7 rounded-3xl bg-white/95 dark:bg-[#0D164E]/88 backdrop-blur-md border border-[#CBD5E1] dark:border-[#38BDF8]/30 shadow-xl"
      >
        <ToolRenderer slug={tool.slug} />
      </section>

      <AdsterraBanner variant="320x50" slotName="tool-mobile-below-calculator" mobileOnly />

      {/* Documentation & Reference */}
      <div className="flex flex-col xl:flex-row xl:items-start gap-8">
        <div className="flex-1 min-w-0 space-y-8">
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="p-6 rounded-3xl bg-white/92 dark:bg-[#101B5C]/78 border border-[#CBD5E1] dark:border-[#38BDF8]/25 space-y-3.5">
              <div className="flex items-center gap-2 text-[#2563EB] dark:text-[#00E5FF]">
                <FlaskConical className="w-4 h-4" aria-hidden="true" />
                <h2 className="font-display text-base font-bold text-[#0F172A] dark:text-white">
                  Formula: {tool.formulaTitle}
                </h2>
              </div>
              <div className="p-3.5 rounded-2xl bg-[#F8FAFC] dark:bg-[#080E3B] border border-[#CBD5E1] dark:border-[#38BDF8]/25 font-data text-xs sm:text-sm text-[#2563EB] dark:text-[#00E5FF] overflow-x-auto">
                {tool.formulaExpression}
              </div>
              <p className="text-sm leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                {tool.formulaExplanation}
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-white/92 dark:bg-[#101B5C]/78 border border-[#CBD5E1] dark:border-[#38BDF8]/25 space-y-3.5">
              <div className="flex items-center gap-2 text-[#2563EB] dark:text-[#00E5FF]">
                <BookOpen className="w-4 h-4" aria-hidden="true" />
                <h2 className="font-display text-base font-bold text-[#0F172A] dark:text-white">
                  Example &amp; How It Works
                </h2>
              </div>
              <div className="p-3.5 rounded-2xl bg-[#F8FAFC] dark:bg-[#080E3B] border border-[#CBD5E1] dark:border-[#38BDF8]/25 text-sm text-[#0F172A] dark:text-white leading-relaxed">
                {tool.exampleCalculation}
              </div>
              <p className="text-sm leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                {tool.howItWorks}
              </p>
            </div>
          </section>

          <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-6 p-6 rounded-3xl bg-white/92 dark:bg-[#101B5C]/78 border border-[#CBD5E1] dark:border-[#38BDF8]/25 space-y-4">
              <div className="flex items-center gap-2 text-[#2563EB] dark:text-[#00E5FF]">
                <ListChecks className="w-4 h-4" aria-hidden="true" />
                <h2 className="font-display text-base font-bold text-[#0F172A] dark:text-white">How to Use</h2>
              </div>
              <ol className="space-y-2.5 text-sm text-[#475569] dark:text-[#CBD5E1]">
                {tool.howToUse.map((step, i) => (
                  <li key={step} className="flex items-start gap-3">
                    <span className="font-data text-xs font-bold text-[#2563EB] dark:text-[#FACC15] mt-0.5 shrink-0">
                      0{i + 1}.
                    </span>
                    <span className="leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="lg:col-span-6 p-6 rounded-3xl bg-white/92 dark:bg-[#101B5C]/78 border border-[#CBD5E1] dark:border-[#38BDF8]/25 space-y-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-amber-500 dark:text-[#FACC15]">
                  <AlertCircle className="w-4 h-4" aria-hidden="true" />
                  <h2 className="font-display text-base font-bold text-[#0F172A] dark:text-white">
                    Assumptions &amp; Limitations
                  </h2>
                </div>
                <p className="text-sm leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                  {tool.assumptionsAndLimitations}
                </p>
              </div>

              <div className="pt-4 border-t border-[#CBD5E1]/70 dark:border-[#38BDF8]/18 space-y-1.5">
                <div className="flex items-center gap-2 text-[#2563EB] dark:text-[#00E5FF]">
                  <Database className="w-4 h-4" aria-hidden="true" />
                  <h3 className="font-display text-sm font-bold text-[#0F172A] dark:text-white">
                    Data Source Attribution
                  </h3>
                </div>
                <p className="text-xs leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                  {tool.dataSourceAttribution}
                </p>
              </div>
            </div>
          </section>

          <section className="space-y-4">
            <div className="flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-[#2563EB] dark:text-[#00E5FF]" aria-hidden="true" />
              <h2 className="font-display text-xl font-extrabold text-[#0F172A] dark:text-white">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="divide-y divide-[#CBD5E1]/70 dark:divide-[#38BDF8]/20 rounded-3xl bg-white/92 dark:bg-[#101B5C]/78 border border-[#CBD5E1] dark:border-[#38BDF8]/25 overflow-hidden">
              {tool.faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={faq.question}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-[#F8FAFC] dark:hover:bg-white/5 transition-colors cursor-pointer"
                    >
                      <span className="text-sm sm:text-base font-bold text-[#0F172A] dark:text-white">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#2563EB] dark:text-[#FACC15] shrink-0 transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-5 text-sm leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        <div className="hidden xl:block w-[196px] shrink-0 xl:sticky xl:top-28">
          <AdsterraBanner variant="160x300" slotName="tool-desktop-sidebar" desktopOnly />
        </div>
      </div>

      {/* Related Tools */}
      {relatedTools.length > 0 && (
        <section className="space-y-5">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-display text-xl font-extrabold text-[#0F172A] dark:text-white">
              Related Climate &amp; Weather Tools
            </h2>
            <Link to="/all-tools" className="text-xs font-bold text-[#2563EB] dark:text-[#FACC15] hover:underline">
              Browse All {TOOLS_CATALOG.length} Tools →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {relatedTools.map((rel) => (
              <ToolCard key={rel.slug} tool={rel} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
