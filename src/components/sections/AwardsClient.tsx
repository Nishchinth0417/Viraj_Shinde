"use client";

import { useMemo, useState } from "react";
import { Award, Expand, Quote, Search, Sparkles, Trophy } from "lucide-react";
import {
  CERTIFICATES_GALLERY,
  EXAM_BADGES,
  FEATURED_HONORS,
  STAGE_AWARD_PHOTOS,
  type AwardCategory,
} from "@/data/awards";
import { TALENTS_DATA } from "@/data/talents";
import { LightboxModal, type LightboxSlide } from "@/components/ui/LightboxModal";
import { SectionHeader } from "@/components/ui/SectionHeader";

const CERT_TABS: AwardCategory[] = [
  "All",
  "Olympiads & STEM",
  "Literary & Speaking",
  "Arts, Sports & Modeling",
  "Civic & Social Honors",
];

export function AwardsClient() {
  const [certTab, setCertTab] = useState<AwardCategory>("All");
  const [query, setQuery] = useState("");
  const [lightboxSlides, setLightboxSlides] = useState<LightboxSlide[]>([]);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const filteredCerts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CERTIFICATES_GALLERY.filter((c) => {
      const matchesCat = certTab === "All" || c.category === certTab;
      const matchesText = !q || c.title.toLowerCase().includes(q) || c.category.toLowerCase().includes(q);
      return matchesCat && matchesText;
    });
  }, [certTab, query]);

  const openSlides = (slides: LightboxSlide[], index: number) => {
    setLightboxSlides(slides);
    setLightboxIdx(index);
  };

  return (
    <div className="bg-[#FDFBF7]">
      {/* Hero */}
      <section className="border-b border-[#E6DDD0] bg-[#0F2744] py-14 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <SectionHeader
            eyebrow="Milestones of Merit"
            title="Awards, Olympiads, Certificates & Multi-Talent Gallery"
            description="Viraj has won gold medals in top mathematics Olympiads (Ramanujan, AICTSD, Aryabhatta), achieved International Rank 9 in ISTSE, excelled in NTSE, SOF, Homi Bhabha, and Space Olympiads, and won national honors in writing, modeling, and innovation."
            theme="dark"
          />

          <div className="flex flex-wrap gap-2">
            {EXAM_BADGES.map((badge) => (
              <span
                key={badge}
                className="rounded-full border border-amber-400/35 bg-amber-400/15 px-3 py-1 text-xs font-semibold text-amber-200"
              >
                {badge}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Featured 4 Flagship Honors */}
      <section className="border-b border-[#E6DDD0] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <SectionHeader
            eyebrow="Top Distinctions"
            title="Signature National & International Achievements"
          />
          <div className="grid gap-6 md:grid-cols-2">
            {FEATURED_HONORS.map((honor) => (
              <div
                key={honor.id}
                className="grid overflow-hidden rounded-3xl border border-[#E6DDD0] bg-white shadow-sm sm:grid-cols-12"
              >
                <div className="flex items-center justify-center bg-stone-100 p-2 sm:col-span-5">
                  <img
                    src={honor.image}
                    alt={honor.title}
                    className="max-h-[240px] w-full rounded-xl object-contain"
                  />
                </div>
                <div className="sm:col-span-7 flex flex-col justify-center p-6">
                  <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-900">
                    <Trophy className="h-3.5 w-3.5 text-amber-700" />
                    {honor.badge}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-bold text-[#0F2744]">
                    {honor.title}
                  </h3>
                  <p className="mt-1 text-xs font-bold uppercase tracking-wider text-amber-800">
                    {honor.stat}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {honor.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Searchable & Filterable Certificate Vault */}
      <section id="certificates" className="scroll-mt-24 border-b border-[#E6DDD0] bg-[#F6F0E4]/55 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <SectionHeader
              eyebrow={`Interactive Vault (${CERTIFICATES_GALLERY.length} Certificates)`}
              title="Viraj’s Award & Certificate Gallery"
              description="Filter by discipline or search any Olympiad, exam, or honor. Click any certificate to inspect it full-screen with zoom."
            />
            <div className="relative w-full lg:w-72">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search ISTSE, Ramanujan, SOF..."
                aria-label="Search certificates"
                className="min-h-[44px] w-full rounded-xl border border-[#D8CEBE] bg-white py-2.5 pl-10 pr-4 text-base text-[#0F2744] shadow-2xs placeholder:text-slate-400 focus:border-amber-500 focus:outline-none sm:text-sm"
              />
            </div>
          </div>

          <div
            className="flex flex-nowrap gap-2 overflow-x-auto no-scrollbar pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0"
            role="tablist"
            aria-label="Filter certificates by category"
          >
            {CERT_TABS.map((tab) => {
              const count =
                tab === "All"
                  ? CERTIFICATES_GALLERY.length
                  : CERTIFICATES_GALLERY.filter((c) => c.category === tab).length;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={certTab === tab}
                  onClick={() => setCertTab(tab)}
                  className={`min-h-[40px] shrink-0 cursor-pointer rounded-full px-4 py-2 text-xs font-bold ${
                    certTab === tab
                      ? "bg-[#0F2744] text-white shadow-sm"
                      : "border border-[#E6DDD0] bg-white text-[#0F2744] hover:bg-amber-50"
                  }`}
                >
                  {tab} ({count})
                </button>
              );
            })}
          </div>

          {filteredCerts.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#D8CEBE] bg-white p-10 text-center text-sm text-slate-600">
              No certificates matched &ldquo;{query}&rdquo;. Try clearing the search or switching categories.
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-5">
              {filteredCerts.map((cert, idx) => (
                <button
                  key={cert.id}
                  type="button"
                  onClick={() =>
                    openSlides(
                      filteredCerts.map((c) => ({
                        src: c.image,
                        title: c.title,
                        subtitle: c.category,
                      })),
                      idx
                    )
                  }
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[#E6DDD0] bg-white text-left shadow-2xs transition hover:border-amber-400 hover:shadow-md"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-100 p-1.5">
                    <img
                      src={cert.image}
                      alt={cert.title}
                      loading="lazy"
                      className="h-full w-full rounded-lg object-contain transition duration-300 group-hover:scale-105"
                    />
                    <span className="absolute right-2 bottom-2 rounded-full bg-[#0F2744]/85 p-1 text-white opacity-0 transition group-hover:opacity-100">
                      <Expand className="h-3.5 w-3.5" />
                    </span>
                  </div>
                  <div className="p-3">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-amber-700">
                      {cert.category}
                    </p>
                    <p className="mt-0.5 text-xs font-semibold leading-snug text-[#0F2744] line-clamp-2">
                      {cert.title}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Stage Felicitation Photos */}
      <section className="border-b border-[#E6DDD0] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <SectionHeader
            eyebrow="On-Stage Moments"
            title="Award Ceremonies & Trophies"
            description="Moments of celebration across literature festivals, fashion runways, school platforms, and civic ceremonies."
          />
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {STAGE_AWARD_PHOTOS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() =>
                  openSlides(
                    STAGE_AWARD_PHOTOS.map((s) => ({
                      src: s.image,
                      title: s.caption,
                      subtitle: "Stage Honor & Felicitation",
                    })),
                    idx
                  )
                }
                className="group overflow-hidden rounded-2xl border border-[#E6DDD0] bg-white text-left shadow-2xs transition hover:border-amber-400 hover:shadow-md"
              >
                <div className="aspect-[4/3] overflow-hidden bg-stone-100">
                  <img
                    src={item.image}
                    alt={item.caption}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition duration-300 group-hover:scale-105"
                  />
                </div>
                <p className="p-3 text-xs font-semibold text-[#0F2744] line-clamp-2">
                  {item.caption}
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* MULTI-TALENT ALL-ROUNDER SECTION */}
      <section id="talents" className="scroll-mt-24 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <SectionHeader
            eyebrow="Beyond Academics"
            title="Dynamic All-Rounder — Runway, Music, Sports & Arts"
            description={TALENTS_DATA.intro}
          />

          {/* Modeling Feature */}
          <div className="grid items-center gap-8 rounded-3xl border border-amber-200 bg-gradient-to-br from-amber-50 via-white to-amber-100/50 p-6 sm:p-8 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-4">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0F2744] px-3 py-1 text-xs font-bold text-amber-300">
                <Sparkles className="h-3.5 w-3.5" />
                Rising Star of Nagpur · Reliance Fashion Walk Winner
              </span>
              <h3 className="font-display text-2xl font-bold text-[#0F2744] sm:text-3xl">
                {TALENTS_DATA.modelingSpotlight.title}
              </h3>
              <p className="text-sm leading-relaxed text-slate-700">
                {TALENTS_DATA.modelingSpotlight.body}
              </p>
              <blockquote className="flex items-start gap-2.5 rounded-2xl bg-[#0F2744] p-4 text-sm italic text-amber-200">
                <Quote className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                <span>&ldquo;{TALENTS_DATA.modelingSpotlight.quote}&rdquo;</span>
              </blockquote>
            </div>
            <div className="lg:col-span-6 grid grid-cols-3 gap-3">
              {TALENTS_DATA.modelingSpotlight.images.map((src, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() =>
                    openSlides(
                      TALENTS_DATA.modelingSpotlight.images.map((imgSrc, k) => ({
                        src: imgSrc,
                        title: `Modeling & Runway Highlight ${k + 1}`,
                        subtitle: "Rising Star of Nagpur & Reliance Fashion Walk",
                      })),
                      i
                    )
                  }
                  className="overflow-hidden rounded-2xl border border-amber-200 bg-white shadow-sm"
                >
                  <img
                    src={src}
                    alt={`Viraj Shinde fashion ramp highlight ${i + 1}`}
                    className="aspect-[3/4] w-full object-cover transition hover:scale-105"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* 12 Core Talents */}
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {TALENTS_DATA.cards.map((talent, idx) => (
              <button
                key={talent.id}
                type="button"
                onClick={() =>
                  openSlides(
                    TALENTS_DATA.cards.map((t) => ({
                      src: t.image,
                      title: t.title,
                      subtitle: t.category,
                      description: t.description,
                    })),
                    idx
                  )
                }
                className="group overflow-hidden rounded-2xl border border-[#E6DDD0] bg-white text-left shadow-2xs transition hover:border-amber-400 hover:shadow-md"
              >
                <div className="aspect-[4/3] overflow-hidden bg-stone-100">
                  <img
                    src={talent.image}
                    alt={talent.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700">
                    {talent.category}
                  </span>
                  <h4 className="mt-0.5 font-display text-base font-bold text-[#0F2744]">
                    {talent.title}
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    {talent.description}
                  </p>
                </div>
              </button>
            ))}
          </div>

          {/* Extra Creative & Stage Moments */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-sm font-bold text-[#0F2744]">
              <Award className="h-4 w-4 text-amber-700" />
              <span>More Cultural, Fancy Dress &amp; Creative Moments</span>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-6">
              {TALENTS_DATA.extraGallery.map((item, idx) => (
                <button
                  key={item.caption}
                  type="button"
                  onClick={() =>
                    openSlides(
                      TALENTS_DATA.extraGallery.map((g) => ({
                        src: g.image,
                        title: g.caption,
                        subtitle: "Viraj Shinde — All-Rounder Moments",
                      })),
                      idx
                    )
                  }
                  className="group overflow-hidden rounded-xl border border-[#E6DDD0] bg-white text-left shadow-2xs"
                >
                  <div className="aspect-square overflow-hidden bg-stone-100">
                    <img
                      src={item.image}
                      alt={item.caption}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition duration-300 group-hover:scale-105"
                    />
                  </div>
                  <p className="p-2 text-[11px] font-semibold text-[#0F2744] line-clamp-1">
                    {item.caption}
                  </p>
                </button>
              ))}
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
