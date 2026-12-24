import React, { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Clock, Wrench } from 'lucide-react';
import { CLIMATE_GUIDES, getGuideBySlug } from '../data/guides';
import { TOOLS_CATALOG } from '../tools/toolsCatalog';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ToolIcon } from '../components/ToolIcon';
import { useSeo } from '../hooks/useSeo';
import { NotFoundPage } from './NotFoundPage';

export function GuideDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const guide = slug ? getGuideBySlug(slug) : undefined;

  const jsonLd = useMemo(() => {
    if (!guide) return undefined;
    return [
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.rajclimatebox.online/' },
          { '@type': 'ListItem', position: 2, name: 'Guides', item: 'https://www.rajclimatebox.online/guides' },
          { '@type': 'ListItem', position: 3, name: guide.title, item: `https://www.rajclimatebox.online${guide.path}` },
        ],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: guide.title,
        description: guide.seoDescription,
        dateModified: guide.updatedAt,
        author: {
          '@type': 'Person',
          name: 'Raj Singh Sengar',
          url: 'https://www.rajclimatebox.online/about-founder',
        },
        publisher: {
          '@type': 'Organization',
          name: 'RajClimateBox — RajToolBox Network',
          url: 'https://www.rajtoolbox.com/',
        },
        mainEntityOfPage: `https://www.rajclimatebox.online${guide.path}`,
      },
    ];
  }, [guide]);

  useSeo({
    title: guide ? guide.seoTitle : 'Guide Not Found | RajClimateBox',
    description: guide ? guide.seoDescription : 'Explore climate and weather guides on RajClimateBox.',
    canonicalPath: guide ? guide.path : '/guides',
    ogType: 'article',
    noindex: !guide,
    jsonLd,
  });

  if (!guide) {
    return <NotFoundPage />;
  }

  const relatedTools = guide.relatedToolSlugs
    .map((s) => TOOLS_CATALOG.find((t) => t.slug === s))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));

  const relatedGuides = guide.relatedGuideSlugs
    .map((s) => CLIMATE_GUIDES.find((g) => g.slug === s))
    .filter((g): g is NonNullable<typeof g> => Boolean(g));

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10">
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: 'Guides', to: '/guides' },
          { label: guide.shortTitle },
        ]}
      />

      <header className="space-y-4 border-b border-[#CBD5E1] dark:border-[#38BDF8]/22 pb-8">
        <div className="flex flex-wrap items-center gap-2.5 text-xs">
          <span className="px-3 py-1 rounded-full font-bold bg-[#EEF2FF] dark:bg-[#101B5C] text-[#2563EB] dark:text-[#00E5FF] border border-[#CBD5E1] dark:border-[#38BDF8]/30">
            {guide.group}
          </span>
          <span className="inline-flex items-center gap-1 text-[#64748B] dark:text-[#94A3B8]">
            <Clock className="w-3.5 h-3.5" aria-hidden="true" />
            {guide.readingTime}
          </span>
          <span className="text-[#64748B] dark:text-[#94A3B8]">Updated {guide.updatedAt}</span>
        </div>

        <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight text-[#0F172A] dark:text-[#F8FAFF]">
          {guide.title}
        </h1>

        <p className="text-base sm:text-lg leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
          {guide.summary}
        </p>
      </header>

      {/* Key Takeaways */}
      <section className="rounded-3xl p-5 sm:p-6 bg-gradient-to-br from-[#EFF6FF] to-[#E0E7FF] dark:from-[#101B5C]/90 dark:to-[#1E1458]/80 border border-[#CBD5E1] dark:border-[#38BDF8]/35 space-y-3">
        <div className="flex items-center gap-2 text-[#2563EB] dark:text-[#FACC15]">
          <BookOpen className="w-4 h-4" aria-hidden="true" />
          <h2 className="font-display text-base font-extrabold text-[#0F172A] dark:text-white">
            Key Takeaways
          </h2>
        </div>
        <ul className="space-y-2 text-sm text-[#1E293B] dark:text-[#E2E8F0]">
          {guide.keyTakeaways.map((point) => (
            <li key={point} className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#16A34A] dark:text-[#22C55E] shrink-0 mt-0.5" aria-hidden="true" />
              <span className="leading-relaxed">{point}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Guide Sections */}
      <div className="space-y-8">
        {guide.sections.map((section) => (
          <section key={section.heading} className="space-y-3.5">
            <h2 className="font-display text-2xl font-extrabold text-[#0F172A] dark:text-[#F8FAFF]">
              {section.heading}
            </h2>
            {section.paragraphs.map((p, idx) => (
              <p key={idx} className="text-sm sm:text-base leading-relaxed text-[#334155] dark:text-[#CBD5E1]">
                {p}
              </p>
            ))}
            {section.bullets && (
              <ul className="list-disc pl-6 space-y-2 text-sm sm:text-base text-[#334155] dark:text-[#CBD5E1]">
                {section.bullets.map((b) => (
                  <li key={b} className="leading-relaxed">{b}</li>
                ))}
              </ul>
            )}
            {section.table && (
              <div className="overflow-x-auto rounded-2xl border border-[#CBD5E1] dark:border-[#38BDF8]/25 bg-white/95 dark:bg-[#0D164E]/80 shadow-md">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <caption className="px-4 py-2.5 text-left font-bold text-[#0F172A] dark:text-[#FACC15] border-b border-[#CBD5E1] dark:border-[#38BDF8]/20 bg-[#F8FAFC] dark:bg-[#080E3B]">
                    {section.table.caption}
                  </caption>
                  <thead>
                    <tr className="border-b border-[#CBD5E1] dark:border-[#38BDF8]/20 bg-[#F1F5F9] dark:bg-[#101B5C]/80">
                      {section.table.headers.map((h) => (
                        <th key={h} className="px-4 py-2.5 font-extrabold text-[#0F172A] dark:text-white whitespace-nowrap">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2E8F0] dark:divide-white/10">
                    {section.table.rows.map((row, rIdx) => (
                      <tr key={rIdx}>
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className={`px-4 py-2.5 text-[#334155] dark:text-[#E2E8F0] ${cIdx === 0 ? 'font-bold text-[#0F172A] dark:text-white whitespace-nowrap' : ''}`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        ))}
      </div>

      {/* Try Related Tools */}
      {relatedTools.length > 0 && (
        <section className="rounded-3xl p-6 bg-white/92 dark:bg-[#101B5C]/78 border border-[#CBD5E1] dark:border-[#38BDF8]/25 space-y-4">
          <div className="flex items-center gap-2 text-[#2563EB] dark:text-[#00E5FF]">
            <Wrench className="w-5 h-5" aria-hidden="true" />
            <h2 className="font-display text-lg font-extrabold text-[#0F172A] dark:text-white">
              Try Related RajClimateBox Tools
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {relatedTools.map((tool) => (
              <Link
                key={tool.slug}
                to={tool.path}
                className="group flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-[#F8FAFC] dark:bg-[#080E3B]/75 border border-[#CBD5E1] dark:border-[#38BDF8]/20 hover:border-[#2563EB] dark:hover:border-[#00E5FF] transition"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#2563EB] to-[#8B5CF6] text-white flex items-center justify-center shrink-0">
                    <ToolIcon name={tool.icon} className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-[#0F172A] dark:text-white truncate">{tool.name}</p>
                    <p className="text-[11px] text-[#64748B] dark:text-[#94A3B8] truncate">{tool.dataNature}</p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#2563EB] dark:text-[#FACC15] shrink-0 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Related Guides */}
      {relatedGuides.length > 0 && (
        <section className="space-y-4">
          <h2 className="font-display text-xl font-extrabold text-[#0F172A] dark:text-white">
            Related Guides
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {relatedGuides.map((rg) => (
              <Link
                key={rg.slug}
                to={rg.path}
                className="p-4 rounded-2xl bg-white/90 dark:bg-[#101B5C]/75 border border-[#CBD5E1] dark:border-[#38BDF8]/25 hover:border-[#2563EB] dark:hover:border-[#00E5FF] transition space-y-1.5"
              >
                <p className="text-[10.5px] font-bold text-[#2563EB] dark:text-[#00E5FF]">{rg.group}</p>
                <p className="font-display text-sm font-bold text-[#0F172A] dark:text-white leading-snug">{rg.title}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      <div className="pt-4">
        <Link
          to="/guides"
          className="inline-flex items-center gap-2 text-sm font-bold text-[#2563EB] dark:text-[#FACC15] hover:underline"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to All {CLIMATE_GUIDES.length} Guides</span>
        </Link>
      </div>
    </article>
  );
}
