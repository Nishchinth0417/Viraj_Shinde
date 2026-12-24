"use client";

import { useState } from "react";
import {
  Calendar,
  Expand,
  ExternalLink,
  Globe,
  Languages,
  Newspaper,
  PlayCircle,
  Tv,
  Youtube,
} from "lucide-react";
import {
  FEATURED_YOUTUBE_VIDEOS,
  PRESS_ITEMS,
  VERIFIED_WEB_FEATURES,
  type PressCategory,
  type PressItem,
} from "@/data/press";
import { PROFILE } from "@/data/profile";
import { LightboxModal, type LightboxSlide } from "@/components/ui/LightboxModal";
import { SectionHeader } from "@/components/ui/SectionHeader";

const PRESS_TABS: PressCategory[] = [
  "All",
  "National & Union Ministers",
  "INSPIRE-MANAK & Science",
  "Childline 1098 & Book",
  "TV & Online Media",
];

export function PressClient() {
  const [filter, setFilter] = useState<PressCategory>("All");
  const [lightboxSlides, setLightboxSlides] = useState<LightboxSlide[]>([]);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const visibleItems =
    filter === "All" ? PRESS_ITEMS : PRESS_ITEMS.filter((p) => p.category === filter);

  const openPressReader = (item: PressItem) => {
    const allImgs = [item.image, ...(item.companionImages ?? [])];
    setLightboxSlides(
      allImgs.map((src, i) => ({
        src,
        title: item.englishHeadline,
        subtitle: `${item.publication} (${item.language}) · Clipping ${i + 1} of ${allImgs.length} — ${item.originalHeadline}`,
        description: item.summary,
        sourceUrl: item.sourceUrl,
        sourceLabel: item.sourceLabel,
      }))
    );
    setLightboxIdx(0);
  };

  return (
    <div className="bg-[#FDFBF7]">
      {/* Hero */}
      <section className="border-b border-[#E6DDD0] bg-[#0F2744] py-14 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-5">
          <SectionHeader
            eyebrow="Press Room & Media Archive"
            title="Newspapers, TV Broadcasts & Official Online Features"
            description="Watch official television broadcasts from TV9 Marathi & Vatsgulma Live, open verified articles on Tarun Bharat, Loksatta, The Hitavada & Youthisthan Foundation, and zoom into every Marathi, Hindi, and English newspaper scan."
            theme="dark"
          />
          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2 rounded-xl border border-amber-400/30 bg-amber-400/10 px-4 py-2 text-xs font-medium text-amber-200">
              <Languages className="h-4 w-4 shrink-0 text-amber-400" />
              <span>
                Original Marathi &amp; Hindi headlines paired with English translations for global readers.
              </span>
            </div>
            <a
              href={PROFILE.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-red-700"
            >
              <Youtube className="h-4 w-4" />
              Watch @virajthevlogger on YouTube
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* 1. PLAYABLE YOUTUBE NEWS BROADCASTS */}
      <section id="videos" className="scroll-mt-24 border-b border-[#E6DDD0] bg-[#F6F0E4]/60 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <SectionHeader
            eyebrow="Watch Television & News Coverage"
            title="Featured News Broadcasts on YouTube"
            description="Play TV9 Marathi and Vatsgulma Live news features directly on this page, or open them on YouTube."
          />

          <div className="grid gap-6 lg:grid-cols-2">
            {FEATURED_YOUTUBE_VIDEOS.map((vid) => (
              <article
                key={vid.id}
                className="flex flex-col overflow-hidden rounded-3xl border border-[#E6DDD0] bg-white shadow-sm"
              >
                <div className="aspect-video w-full bg-black">
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${vid.youtubeId}`}
                    title={vid.englishTitle}
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    className="h-full w-full border-0"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-red-50 px-3 py-1 text-xs font-bold text-red-700 ring-1 ring-red-200">
                      <PlayCircle className="h-3.5 w-3.5" />
                      {vid.channel}
                    </span>
                    <a
                      href={vid.watchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#0F2744] hover:text-amber-700"
                    >
                      Open on YouTube <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                  <h3 className="mt-3 font-display text-lg font-bold text-[#0F2744]">
                    {vid.englishTitle}
                  </h3>
                  <p className="mt-1 font-devanagari text-xs font-semibold text-amber-900">
                    {vid.originalTitle}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{vid.summary}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 2. VERIFIED ONLINE ARTICLES & VIDEO REPORTS */}
      <section className="border-b border-[#E6DDD0] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <SectionHeader
            eyebrow="Direct Source Links"
            title="Verified Online Articles & Broadcast Features"
            description="Click any publication below to read the original news story or watch the video directly on the publisher's website."
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {VERIFIED_WEB_FEATURES.map((feat) => (
              <a
                key={feat.id}
                href={feat.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col rounded-2xl border border-[#E6DDD0] bg-white p-5 shadow-2xs transition hover:-translate-y-0.5 hover:border-amber-400 hover:shadow-md"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold text-amber-950">
                    <Globe className="h-3 w-3 text-amber-700" />
                    {feat.outlet}
                  </span>
                  <ExternalLink className="h-4 w-4 text-slate-400 transition group-hover:text-[#0F2744]" />
                </div>
                <p className="mt-2 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  {feat.type}
                  {feat.date ? ` · ${feat.date}` : ""}
                </p>
                <h3 className="mt-1.5 font-display text-base font-bold leading-snug text-[#0F2744] group-hover:text-amber-800">
                  {feat.title}
                </h3>
                <p className="mt-2 flex-1 text-xs leading-relaxed text-slate-600">
                  {feat.summary}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#0F2744]">
                  {feat.type === "Video Report" ? "Watch Video Report" : "Read Original Article"}
                  <ExternalLink className="h-3 w-3" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 3. PRINT & SCAN ARCHIVE */}
      <section className="border-b border-[#E6DDD0] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <SectionHeader
            eyebrow="Complete Press Clipping Archive"
            title="Newspaper Scans & Illustrated Media Features"
            description="Filter by topic and click any card to inspect the full-resolution clipping with zoom."
          />

          <div
            className="flex flex-nowrap gap-2 overflow-x-auto no-scrollbar pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0"
            role="tablist"
            aria-label="Filter press coverage"
          >
            {PRESS_TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={filter === tab}
                onClick={() => setFilter(tab)}
                className={`min-h-[40px] shrink-0 cursor-pointer rounded-full px-4 py-2 text-xs font-bold ${
                  filter === tab
                    ? "bg-[#0F2744] text-white shadow-sm"
                    : "border border-[#E6DDD0] bg-white text-[#0F2744] hover:bg-amber-50"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {visibleItems.map((item) => {
              const totalClippings = 1 + (item.companionImages?.length ?? 0);
              return (
                <article
                  key={item.id}
                  className="flex flex-col overflow-hidden rounded-3xl border border-[#E6DDD0] bg-white shadow-xs transition hover:border-amber-400 hover:shadow-lg"
                >
                  <button
                    type="button"
                    onClick={() => openPressReader(item)}
                    className="group relative aspect-[16/10] w-full overflow-hidden bg-stone-100 text-left"
                  >
                    <img
                      src={item.image}
                      alt={item.englishHeadline}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition duration-300 group-hover:scale-105"
                    />
                    <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-[#0F2744]/90 px-3 py-1 text-[11px] font-bold text-amber-300">
                      {item.language === "TV Broadcast" ? (
                        <Tv className="h-3 w-3" />
                      ) : (
                        <Newspaper className="h-3 w-3" />
                      )}
                      {item.publication}
                    </span>
                    <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-[#0F2744] shadow">
                      <Expand className="h-3.5 w-3.5" />
                      {totalClippings > 1
                        ? `Zoom & Read (${totalClippings} scans)`
                        : "Zoom & Read"}
                    </span>
                  </button>

                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-wider">
                      <span className="rounded bg-amber-100 px-2 py-0.5 text-amber-900">
                        {item.category}
                      </span>
                      <span className="rounded bg-stone-100 px-2 py-0.5 text-slate-600">
                        {item.language}
                      </span>
                      {item.publishedDate && (
                        <span className="inline-flex items-center gap-1 rounded bg-sky-50 px-2 py-0.5 text-sky-900">
                          <Calendar className="h-3 w-3" />
                          {item.publishedDate}
                        </span>
                      )}
                    </div>

                    <h2 className="mt-2 font-display text-xl font-bold text-[#0F2744]">
                      {item.englishHeadline}
                    </h2>

                    <p className="mt-1.5 font-devanagari text-sm font-medium text-amber-900">
                      {item.originalHeadline}
                    </p>

                    <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">
                      {item.summary}
                    </p>

                    <div className="mt-4 flex flex-col items-stretch justify-between gap-2.5 border-t border-stone-100 pt-3 sm:flex-row sm:items-center sm:gap-3">
                      <button
                        type="button"
                        onClick={() => openPressReader(item)}
                        className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg border border-stone-200 px-3 py-1.5 text-xs font-bold text-[#0F2744] hover:bg-stone-50 hover:text-amber-700 sm:justify-start sm:border-0 sm:px-0 sm:hover:bg-transparent"
                      >
                        <Expand className="h-3.5 w-3.5" />
                        Zoom Clipping{totalClippings > 1 ? `s (${totalClippings})` : ""}
                      </button>

                      {item.sourceUrl && (
                        <a
                          href={item.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg bg-amber-400/90 px-3.5 py-2 text-xs font-bold text-[#0F2744] transition hover:bg-amber-300"
                        >
                          {item.sourceLabel ?? "Read Original Article"}
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. OFFICIAL YOUTUBE CHANNEL HUB — VIRAJ THE VLOGGER ! */}
      <section className="bg-[#F6F0E4]/70 py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-red-200 bg-gradient-to-br from-white via-amber-50/40 to-red-50/50 p-8 shadow-sm sm:p-10">
            <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
              <div className="space-y-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-red-100 px-3 py-1 text-xs font-bold text-red-800">
                  <Youtube className="h-3.5 w-3.5" />
                  Official YouTube Channel · @virajthevlogger
                </span>
                <h2 className="font-display text-3xl font-bold text-[#0F2744]">
                  {PROFILE.vloggerHandle}
                </h2>
                <p className="max-w-xl text-sm leading-relaxed text-slate-700">
                  Subscribe to Viraj&apos;s official YouTube channel for Childline 1098 school
                  campaigns, national science &amp; <em>New Age KANAGI</em> updates, poetry
                  recitations, festival celebrations, and award-winning Ganpati decoration vlogs.
                </p>
              </div>
              <a
                href={PROFILE.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-red-600 px-6 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-red-700 md:w-auto"
              >
                <Youtube className="h-5 w-5" />
                Visit @virajthevlogger
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <LightboxModal
        slides={lightboxSlides}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onNavigate={setLightboxIdx}
      />
    </div>
  );
}
