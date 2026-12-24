import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Globe2, GraduationCap, Laptop, Mail, Sparkles } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { NetworkSection } from '../components/NetworkSection';
import { useSeo } from '../hooks/useSeo';
import { PARENT_NETWORK, RAJTOOLBOX_NETWORK } from '../data/network';

const FOUNDER_PHOTO_SRC = '/assets/aistudio/1798105788942_f4e31304.jpg';

export function AboutFounderPage() {
  const jsonLd = useMemo(
    () => [
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.rajclimatebox.online/' },
          { '@type': 'ListItem', position: 2, name: 'About', item: 'https://www.rajclimatebox.online/about' },
          { '@type': 'ListItem', position: 3, name: 'About Founder', item: 'https://www.rajclimatebox.online/about-founder' },
        ],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: 'Raj Singh Sengar',
        jobTitle: 'Founder of RajToolBox Network',
        description:
          'Founder of RajToolBox Network with a B.Sc. Physics qualification, focused on website development, web technologies, digital platform development, and technology innovation.',
        image: `https://www.rajclimatebox.online${FOUNDER_PHOTO_SRC}`,
        email: 'mailto:rajdailytools@gmail.com',
        hasCredential: {
          '@type': 'EducationalOccupationalCredential',
          credentialCategory: 'degree',
          name: 'B.Sc. Physics',
        },
        worksFor: {
          '@type': 'Organization',
          name: 'RajToolBox Network',
          url: 'https://www.rajtoolbox.com/',
        },
        sameAs: [
          'https://www.rajtoolbox.com/',
          'https://www.rajclimatebox.online/',
        ],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'ProfilePage',
        name: 'Raj Singh Sengar – Founder of RajToolBox Network',
        url: 'https://www.rajclimatebox.online/about-founder',
        mainEntity: {
          '@type': 'Person',
          name: 'Raj Singh Sengar',
          jobTitle: 'Founder of RajToolBox Network',
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: 'RajToolBox Network',
        url: 'https://www.rajtoolbox.com/',
        email: 'rajdailytools@gmail.com',
        founder: {
          '@type': 'Person',
          name: 'Raj Singh Sengar',
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'RajClimateBox',
        url: 'https://www.rajclimatebox.online/',
        publisher: {
          '@type': 'Organization',
          name: 'RajToolBox Network',
          url: 'https://www.rajtoolbox.com/',
        },
      },
    ],
    []
  );

  useSeo({
    title: 'Raj Singh Sengar – Founder of RajToolBox Network | B.Sc. Physics',
    description:
      'Meet Raj Singh Sengar, founder of RajToolBox Network, a digital platform network focused on useful online tools, technology and innovation.',
    canonicalPath: '/about-founder',
    noindex: false,
    jsonLd,
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-12">
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: 'About', to: '/about' },
          { label: 'About Founder' },
        ]}
      />

      {/* Founder Profile Hero */}
      <section className="relative overflow-hidden rounded-[2rem] p-6 sm:p-10 bg-white/92 dark:bg-[#101B5C]/82 backdrop-blur-md border border-[#CBD5E1] dark:border-[#38BDF8]/30 shadow-2xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Real Uploaded Founder Photograph */}
          <div className="lg:col-span-4 flex justify-center">
            <div className="relative p-2 rounded-[2rem] bg-gradient-to-br from-[#00E5FF] via-[#2563EB] to-[#8B5CF6] shadow-[0_14px_40px_rgba(37,99,235,0.4)]">
              <div className="overflow-hidden rounded-[1.55rem] bg-[#080E3B] w-64 sm:w-72 aspect-[4/5]">
                <img
                  src={FOUNDER_PHOTO_SRC}
                  alt="Raj Singh Sengar – Founder of RajToolBox Network"
                  loading="eager"
                  decoding="async"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
          </div>

          {/* Truthful Founder Biography */}
          <div className="lg:col-span-8 space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider bg-[#FACC15] text-[#080E3B]">
                Founder Profile
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#EEF2FF] dark:bg-[#080E3B] text-[#2563EB] dark:text-[#00E5FF] border border-[#CBD5E1] dark:border-[#38BDF8]/30">
                <GraduationCap className="w-3.5 h-3.5" aria-hidden="true" />
                <span>B.Sc. Physics</span>
              </span>
            </div>

            <div className="space-y-1.5">
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0F172A] dark:text-[#F8FAFF]">
                Raj Singh Sengar
              </h1>
              <p className="text-base sm:text-lg font-bold text-[#2563EB] dark:text-[#00E5FF]">
                Founder of RajToolBox Network
              </p>
            </div>

            <div className="space-y-3 text-sm sm:text-base leading-relaxed text-[#334155] dark:text-[#CBD5E1]">
              <p>
                <strong>Raj Singh Sengar</strong> is the founder of{' '}
                <a
                  href={PARENT_NETWORK.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-[#2563EB] dark:text-[#FACC15] hover:underline"
                >
                  RajToolBox Network
                </a>
                , a multi-platform collection of focused online tools designed to make everyday calculations, measurements, and digital tasks clear and accessible.
              </p>
              <p>
                He holds a <strong>B.Sc. Physics</strong> qualification and brings strong interests in website development, modern web technologies, digital platform development, and technology innovation. Through the RajToolBox Network—spanning {RAJTOOLBOX_NETWORK.length} specialized websites—he is building practical, browser-based platforms including <strong>RajClimateBox</strong> for climate, weather, air quality, and environmental tools.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={PARENT_NETWORK.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-extrabold text-white bg-gradient-to-r from-[#2563EB] to-[#8B5CF6] shadow-md hover:brightness-110 transition"
              >
                <span>Visit RajToolBox.com</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${PARENT_NETWORK.email}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold text-[#0F172A] dark:text-white bg-[#F1F5F9] dark:bg-[#080E3B] border border-[#CBD5E1] dark:border-[#38BDF8]/35 hover:border-[#2563EB] dark:hover:border-[#00E5FF] transition"
              >
                <Mail className="w-4 h-4 text-[#2563EB] dark:text-[#00E5FF]" aria-hidden="true" />
                <span>{PARENT_NETWORK.email}</span>
              </a>
              <Link
                to="/about"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-bold text-[#2563EB] dark:text-[#FACC15] hover:underline"
              >
                <span>About RajClimateBox</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Focus Areas */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="p-6 rounded-3xl bg-white/90 dark:bg-[#101B5C]/76 border border-[#CBD5E1] dark:border-[#38BDF8]/25 space-y-2.5">
          <span className="w-10 h-10 rounded-xl bg-sky-500/15 text-sky-500 dark:text-[#00E5FF] flex items-center justify-center">
            <Laptop className="w-5 h-5" aria-hidden="true" />
          </span>
          <h2 className="font-display text-lg font-extrabold text-[#0F172A] dark:text-white">
            Web Technologies
          </h2>
          <p className="text-sm leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
            Focused on website development, fast responsive interfaces, and practical browser-first web utilities.
          </p>
        </div>

        <div className="p-6 rounded-3xl bg-white/90 dark:bg-[#101B5C]/76 border border-[#CBD5E1] dark:border-[#38BDF8]/25 space-y-2.5">
          <span className="w-10 h-10 rounded-xl bg-purple-500/15 text-purple-600 dark:text-purple-300 flex items-center justify-center">
            <Globe2 className="w-5 h-5" aria-hidden="true" />
          </span>
          <h2 className="font-display text-lg font-extrabold text-[#0F172A] dark:text-white">
            Digital Platform Development
          </h2>
          <p className="text-sm leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
            Developing specialized online tool hubs organized under the RajToolBox Network umbrella.
          </p>
        </div>

        <div className="p-6 rounded-3xl bg-white/90 dark:bg-[#101B5C]/76 border border-[#CBD5E1] dark:border-[#38BDF8]/25 space-y-2.5">
          <span className="w-10 h-10 rounded-xl bg-amber-500/15 text-amber-500 dark:text-[#FACC15] flex items-center justify-center">
            <Sparkles className="w-5 h-5" aria-hidden="true" />
          </span>
          <h2 className="font-display text-lg font-extrabold text-[#0F172A] dark:text-white">
            Technology Innovation
          </h2>
          <p className="text-sm leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
            Applying a B.Sc. Physics foundation to build clear, understandable, formula-driven digital tools.
          </p>
        </div>
      </section>

      {/* Network Grid */}
      <NetworkSection compactHeading />
    </div>
  );
}
