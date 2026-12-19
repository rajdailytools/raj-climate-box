import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AlertCircle,
  BookOpen,
  ChevronDown,
  Database,
  FlaskConical,
  HelpCircle,
  ListChecks,
} from 'lucide-react';
import { getToolBySlug, TOOLS_CATALOG } from '../tools/toolsCatalog';
import { getCategoryPageById } from '../seo/siteRoutes';
import { ToolRenderer } from '../tools/ToolRenderer';
import { ToolCard, ToolIcon } from '../components/ToolCard';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { useSeo } from '../hooks/useSeo';
import { AdsterraBanner } from '../components/ads/AdsterraBanner';
import { NotFoundPage } from './NotFoundPage';

export function ToolPage() {
  const { slug } = useParams<{ slug: string }>();
  const tool = slug ? getToolBySlug(slug) : undefined;
  const categoryPage = tool ? getCategoryPageById(tool.category) : undefined;
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const jsonLd = useMemo(() => {
    if (!tool) return undefined;
    const catPath = categoryPage ? categoryPage.path : '/all-tools';
    return [
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://rajclimatebox.online/' },
          { '@type': 'ListItem', position: 2, name: tool.categoryLabel, item: `https://rajclimatebox.online${catPath}` },
          { '@type': 'ListItem', position: 3, name: tool.name, item: `https://rajclimatebox.online${tool.path}` },
        ],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: tool.name,
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'Web Browser',
        url: `https://rajclimatebox.online${tool.path}`,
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
  }, [tool, categoryPage]);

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
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-12">
      {/* Breadcrumb Navigation */}
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: tool.categoryLabel, to: categoryPage?.path ?? '/all-tools' },
          { label: tool.name },
        ]}
      />

      {/* Tool Header */}
      <header className="space-y-4">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br from-[#15803D] to-[#0284C7] text-white shrink-0">
            <ToolIcon name={tool.icon} className="w-6 h-6" />
          </div>
          <div className="space-y-1.5">
            <p className="text-xs font-medium text-[#4F6B5D] dark:text-[#8AA697]">
              {tool.categoryLabel} · {tool.dataNature}
            </p>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#163326] dark:text-[#E8F4ED]">
              {tool.name}
            </h1>
          </div>
        </div>
        <p className="text-base leading-relaxed text-[#4F6B5D] dark:text-[#9DB8A9] max-w-3xl">
          {tool.intro}
        </p>
      </header>

      {/* Interactive Tool Workspace */}
      <section aria-label={`${tool.name} interactive calculator`} className="p-5 sm:p-7 rounded-2xl bg-white dark:bg-[#12261E] border border-[#D2E7DC] dark:border-[#214034]">
        <ToolRenderer slug={tool.slug} />
      </section>

      <AdsterraBanner variant="320x50" slotName="tool-mobile-below-calculator" mobileOnly />

      {/* Documentation & Reference with Desktop Sidebar (160x300) */}
      <div className="flex flex-col xl:flex-row xl:items-start gap-8">
        <div className="flex-1 min-w-0 space-y-12">
          {/* Scientific Reference Grid: Formula + Worked Example */}
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-6 rounded-2xl bg-white dark:bg-[#12261E] border border-[#D2E7DC] dark:border-[#214034] space-y-3.5">
          <div className="flex items-center gap-2 text-[#15803D] dark:text-[#84CC16]">
            <FlaskConical className="w-4 h-4" aria-hidden="true" />
            <h2 className="text-base font-bold text-[#163326] dark:text-[#E8F4ED]">
              Formula Explanation: {tool.formulaTitle}
            </h2>
          </div>
          <div className="p-3.5 rounded-xl bg-[#F3FAF6] dark:bg-[#0B1712] border border-[#D2E7DC] dark:border-[#214034] font-data text-xs sm:text-sm text-[#15803D] dark:text-[#84CC16] overflow-x-auto">
            {tool.formulaExpression}
          </div>
          <p className="text-sm leading-relaxed text-[#4F6B5D] dark:text-[#9DB8A9]">
            {tool.formulaExplanation}
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-white dark:bg-[#12261E] border border-[#D2E7DC] dark:border-[#214034] space-y-3.5">
          <div className="flex items-center gap-2 text-[#15803D] dark:text-[#84CC16]">
            <BookOpen className="w-4 h-4" aria-hidden="true" />
            <h2 className="text-base font-bold text-[#163326] dark:text-[#E8F4ED]">
              Example Calculation & How It Works
            </h2>
          </div>
          <div className="p-3.5 rounded-xl bg-[#F3FAF6] dark:bg-[#0B1712] border border-[#D2E7DC] dark:border-[#214034] text-sm text-[#163326] dark:text-[#E8F4ED] leading-relaxed">
            {tool.exampleCalculation}
          </div>
          <p className="text-sm leading-relaxed text-[#4F6B5D] dark:text-[#9DB8A9]">
            {tool.howItWorks}
          </p>
        </div>
      </section>

      {/* How to Use + Assumptions & Data Attribution */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 p-6 rounded-2xl bg-white dark:bg-[#12261E] border border-[#D2E7DC] dark:border-[#214034] space-y-4">
          <div className="flex items-center gap-2 text-[#15803D] dark:text-[#84CC16]">
            <ListChecks className="w-4 h-4" aria-hidden="true" />
            <h2 className="text-base font-bold text-[#163326] dark:text-[#E8F4ED]">How to Use</h2>
          </div>
          <ol className="space-y-2.5 text-sm text-[#4F6B5D] dark:text-[#9DB8A9]">
            {tool.howToUse.map((step, i) => (
              <li key={step} className="flex items-start gap-3">
                <span className="font-data text-xs font-bold text-[#15803D] dark:text-[#84CC16] mt-0.5 shrink-0">
                  0{i + 1}.
                </span>
                <span className="leading-relaxed">{step}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="lg:col-span-6 p-6 rounded-2xl bg-white dark:bg-[#12261E] border border-[#D2E7DC] dark:border-[#214034] space-y-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-[#D99B26] dark:text-[#F5C76B]">
              <AlertCircle className="w-4 h-4" aria-hidden="true" />
              <h2 className="text-base font-bold text-[#163326] dark:text-[#E8F4ED]">
                Assumptions & Scientific Limitations
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-[#4F6B5D] dark:text-[#9DB8A9]">
              {tool.assumptionsAndLimitations}
            </p>
          </div>

          <div className="pt-4 border-t border-[#E3F0E8] dark:border-[#1B352A] space-y-1.5">
            <div className="flex items-center gap-2 text-[#15803D] dark:text-[#84CC16]">
              <Database className="w-4 h-4" aria-hidden="true" />
              <h3 className="text-sm font-bold text-[#163326] dark:text-[#E8F4ED]">
                Data Source Attribution
              </h3>
            </div>
            <p className="text-xs leading-relaxed text-[#4F6B5D] dark:text-[#9DB8A9]">
              {tool.dataSourceAttribution}
            </p>
          </div>
        </div>
      </section>

      {/* Tool-Specific FAQs */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-[#15803D] dark:text-[#84CC16]" aria-hidden="true" />
          <h2 className="text-xl font-bold text-[#163326] dark:text-[#E8F4ED]">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="divide-y divide-[#D2E7DC] dark:divide-[#214034] rounded-2xl bg-white dark:bg-[#12261E] border border-[#D2E7DC] dark:border-[#214034] overflow-hidden">
          {tool.faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={faq.question}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-[#F3FAF6] dark:hover:bg-[#173227] transition-colors cursor-pointer"
                >
                  <span className="text-sm sm:text-base font-semibold text-[#163326] dark:text-[#E8F4ED]">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#15803D] dark:text-[#84CC16] shrink-0 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-sm leading-relaxed text-[#4F6B5D] dark:text-[#9DB8A9]">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
          </section>
        </div>

        {/* Desktop Sidebar (160x300) alongside reference & FAQ documentation */}
        <div className="hidden xl:block w-[196px] shrink-0 xl:sticky xl:top-24">
          <AdsterraBanner variant="160x300" slotName="tool-desktop-sidebar" desktopOnly />
        </div>
      </div>

      {/* Related Tools */}
      {relatedTools.length > 0 && (
        <section className="space-y-5">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-xl font-bold text-[#163326] dark:text-[#E8F4ED]">Related Climate & Weather Tools</h2>
            <Link to="/all-tools" className="text-sm font-semibold text-[#15803D] dark:text-[#84CC16] hover:underline">
              Browse All {TOOLS_CATALOG.length} Tools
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
