import React, { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Database, ArrowLeft } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ResilientImage } from '../components/ResilientImage';
import { ToolCard } from '../components/ToolCard';
import { buildBreadcrumbJsonLd, useSeo } from '../hooks/useSeo';
import { getArticleBySlug, getPublishedArticles } from '../data/climateArticles';
import { TOOLS_CATALOG } from '../tools/toolsCatalog';
import { SITE_ORIGIN } from '../seo/siteRoutes';
import { AdsterraBanner } from '../components/ads/AdsterraBanner';
import { AdsterraNativeBanner } from '../components/ads/AdsterraNativeBanner';
import { NotFoundPage } from './NotFoundPage';

export function GuideDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const article = slug ? getArticleBySlug(slug) : undefined;

  const jsonLd = useMemo(() => {
    if (!article) return undefined;
    return [
      buildBreadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: 'Weather & Climate Guides', path: '/guides' },
        { name: article.title, path: article.path },
      ]),
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: article.title,
        description: article.seoDescription,
        datePublished: article.publishedAt,
        dateModified: article.updatedAt,
        author: {
          '@type': 'Person',
          name: 'Raj Singh',
        },
        publisher: {
          '@type': 'Organization',
          name: 'RajClimateBox — RajToolBox Network',
        },
        mainEntityOfPage: `${SITE_ORIGIN}${article.path}`,
      },
    ];
  }, [article]);

  useSeo({
    title: article ? article.seoTitle : 'Guide Not Found | RajClimateBox',
    description: article
      ? article.seoDescription
      : 'The requested weather or climate guide could not be found on RajClimateBox.',
    canonicalPath: article ? article.path : '/guides',
    ogType: article ? 'article' : 'website',
    noindex: !article,
    jsonLd,
  });

  if (!article) {
    return <NotFoundPage />;
  }

  const relatedTools = article.relatedToolSlugs
    .map((s) => TOOLS_CATALOG.find((t) => t.slug === s))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));

  const otherGuides = getPublishedArticles().filter((a) => a.slug !== article.slug).slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <div className="flex flex-col xl:flex-row xl:items-start gap-8">
        <article className="flex-1 min-w-0 max-w-5xl space-y-10">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'Weather & Climate Guides', to: '/guides' },
              { label: article.title },
            ]}
          />

          <header className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#556B73] dark:text-[#8DA9B3]">
              <span className="font-semibold text-[#087F8C] dark:text-[#65C7A5]">{article.category}</span>
              <span aria-hidden="true">·</span>
              <span>{article.readTime}</span>
              <span aria-hidden="true">·</span>
              <span>Published <time dateTime={article.publishedAt} className="font-data">{article.publishedAt}</time></span>
              <span aria-hidden="true">·</span>
              <span>Updated <time dateTime={article.updatedAt} className="font-data">{article.updatedAt}</time></span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#172C35] dark:text-[#EAF5F6] leading-tight">
              {article.title}
            </h1>

            <p className="text-base sm:text-lg leading-relaxed text-[#556B73] dark:text-[#9BB5BF]">
              {article.excerpt}
            </p>
          </header>

          <div className="rounded-2xl overflow-hidden border border-[#DFEBEB] dark:border-[#1E3F4F] bg-[#091D27]">
            <ResilientImage
              src={article.image.src}
              alt={article.image.alt}
              priority
              className="w-full aspect-[16/8] object-cover"
            />
          </div>

          <AdsterraBanner variant="320x50" slotName="guide-mobile-top" mobileOnly />

          {/* Article Body */}
          <div className="p-6 sm:p-9 rounded-2xl bg-white dark:bg-[#102B37] border border-[#DFEBEB] dark:border-[#1E3F4F] space-y-8">
            {article.sections.map((sec, index) => (
              <React.Fragment key={sec.heading}>
                <section className="space-y-3">
                  <h2 className="text-xl sm:text-2xl font-bold text-[#172C35] dark:text-[#EAF5F6]">
                    {sec.heading}
                  </h2>
                  {sec.subheading && (
                    <h3 className="text-base font-semibold text-[#087F8C] dark:text-[#65C7A5]">
                      {sec.subheading}
                    </h3>
                  )}
                  <div className="space-y-4 text-sm sm:text-base leading-relaxed text-[#556B73] dark:text-[#B3CBD2]">
                    {sec.paragraphs.map((p) => (
                      <p key={p.slice(0, 32)}>{p}</p>
                    ))}
                  </div>
                </section>
                {index === 0 && (
                  <AdsterraBanner
                    variant="300x250"
                    slotName="guide-in-article"
                    className="py-2"
                  />
                )}
              </React.Fragment>
            ))}

            <div className="pt-6 border-t border-[#EDF5F5] dark:border-[#183847] flex items-start gap-2.5 text-xs text-[#556B73] dark:text-[#8DA9B3]">
              <Database className="w-4 h-4 text-[#087F8C] dark:text-[#65C7A5] shrink-0 mt-0.5" aria-hidden="true" />
              <p>
                <strong className="text-[#172C35] dark:text-[#EAF5F6]">References & Data Sources:</strong> {article.dataSources}
              </p>
            </div>
          </div>

          {/* Native Banner between informational article content and related tools */}
          <AdsterraNativeBanner slotName="guide-detail-native" />

          {/* Related Interactive Tools */}
      {relatedTools.length > 0 && (
        <section className="space-y-5">
          <h2 className="text-xl font-bold text-[#172C35] dark:text-[#EAF5F6]">
            Related Interactive Tools
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {relatedTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        </section>
      )}

      {/* More Guides */}
      <section className="p-6 rounded-2xl bg-white dark:bg-[#102B37] border border-[#DFEBEB] dark:border-[#1E3F4F] space-y-4">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-base font-bold text-[#172C35] dark:text-[#EAF5F6]">More Weather & Climate Guides</h2>
          <Link to="/guides" className="inline-flex items-center gap-1 text-xs font-semibold text-[#087F8C] dark:text-[#65C7A5] hover:underline">
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>All Guides</span>
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {otherGuides.map((g) => (
            <Link
              key={g.slug}
              to={g.path}
              className="p-4 rounded-xl bg-[#F4FAFA] dark:bg-[#091D27] border border-[#E5F0F0] dark:border-[#183847] hover:border-[#087F8C] dark:hover:border-[#65C7A5] transition-colors space-y-1.5"
            >
              <p className="text-xs text-[#556B73] dark:text-[#8DA9B3]">{g.category}</p>
              <h3 className="text-sm font-semibold text-[#172C35] dark:text-[#EAF5F6] leading-snug">{g.title}</h3>
            </Link>
          ))}
        </div>
          </section>
        </article>

        {/* Tall Desktop Sidebar (160x600) — only renders on xl viewports with ample vertical height */}
        <div className="hidden xl:block w-[196px] shrink-0 xl:sticky xl:top-24">
          <AdsterraBanner variant="160x600" slotName="guide-desktop-sidebar" desktopOnly />
        </div>
      </div>
    </div>
  );
}
