import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ResilientImage } from '../components/ResilientImage';
import { buildBreadcrumbJsonLd, useSeo } from '../hooks/useSeo';
import { getPublishedArticles } from '../data/climateArticles';
import { SITE_ORIGIN } from '../seo/siteRoutes';
import { AdsterraBanner } from '../components/ads/AdsterraBanner';

export function GuidesIndexPage() {
  const articles = useMemo(() => getPublishedArticles(), []);
  const [selectedTopic, setSelectedTopic] = useState<string>('All');

  const topics = useMemo(
    () => ['All', ...Array.from(new Set(articles.map((a) => a.category)))],
    [articles]
  );

  const visible = useMemo(
    () => (selectedTopic === 'All' ? articles : articles.filter((a) => a.category === selectedTopic)),
    [articles, selectedTopic]
  );

  const jsonLd = useMemo(
    () => [
      buildBreadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: 'Climate & Weather Guides', path: '/guides' },
      ]),
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Weather & Climate Guides',
        description:
          'Read scientific weather education guides on ocean heat transport, solar irradiance, sea level rise, thermal comfort, and NASA global temperature anomalies.',
        url: `${SITE_ORIGIN}/guides`,
      },
    ],
    []
  );

  useSeo({
    title: 'Weather & Climate Guides – Scientific Explainers | RajClimateBox',
    description:
      'Read evidence-based weather and climate guides covering ocean circulation, heat index, dew point, solar irradiance, sea level rise, and global temperature records.',
    canonicalPath: '/guides',
    jsonLd,
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Weather & Climate Guides' }]} />

      <header className="max-w-3xl space-y-3">
        <p className="text-xs font-semibold text-[#087F8C] dark:text-[#65C7A5]">
          Weather Education & Climate Research · {articles.length} Published Guides
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#172C35] dark:text-[#EAF5F6]">
          Weather & Climate Science Guides
        </h1>
        <p className="text-base leading-relaxed text-[#556B73] dark:text-[#9BB5BF]">
          Clear, source-cited explainers connecting atmospheric physics, renewable solar irradiance, sea level altimetry, and everyday weather indices directly to our interactive tools.
        </p>
      </header>

      {/* Topic Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {topics.map((topic) => (
          <button
            key={topic}
            type="button"
            onClick={() => setSelectedTopic(topic)}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              selectedTopic === topic
                ? 'bg-[#087F8C] text-white'
                : 'bg-white dark:bg-[#102B37] border border-[#DFEBEB] dark:border-[#1E3F4F] text-[#556B73] dark:text-[#9BB5BF] hover:border-[#087F8C]'
            }`}
          >
            {topic}
          </button>
        ))}
      </div>

      <AdsterraBanner variant="320x50" slotName="guides-index-mobile" mobileOnly />

      {/* Articles Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visible.map((article) => (
          <article
            key={article.slug}
            className="group rounded-2xl bg-white dark:bg-[#102B37] border border-[#DFEBEB] dark:border-[#1E3F4F] overflow-hidden flex flex-col"
          >
            <Link to={article.path} className="block overflow-hidden aspect-[4/3] bg-[#091D27]">
              <ResilientImage
                src={article.image.src}
                alt={article.image.alt}
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
              />
            </Link>
            <div className="p-5 flex-1 flex flex-col justify-between gap-4">
              <div className="space-y-2.5">
                <div className="flex items-center gap-2 text-xs text-[#556B73] dark:text-[#8DA9B3]">
                  <span>{article.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.readTime}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-data">{article.updatedAt}</span>
                </div>
                <h2 className="text-lg font-bold text-[#172C35] dark:text-[#EAF5F6] leading-snug">
                  <Link to={article.path} className="hover:text-[#087F8C] dark:hover:text-[#65C7A5] transition-colors">
                    {article.title}
                  </Link>
                </h2>
                <p className="text-sm text-[#556B73] dark:text-[#9BB5BF] leading-relaxed">
                  {article.excerpt}
                </p>
              </div>
              <Link
                to={article.path}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#087F8C] dark:text-[#65C7A5] hover:underline"
              >
                <span>Read Full Guide</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
      </section>

      <AdsterraBanner variant="300x250" slotName="guides-index-bottom" className="pt-2" />
    </div>
  );
}
