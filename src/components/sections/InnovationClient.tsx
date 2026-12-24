"use client";

import { useState } from "react";
import {
  Award,
  CheckCircle2,
  Expand,
  ExternalLink,
  FlaskConical,
  GraduationCap,
  MapPin,
  ShieldCheck,
  Sparkles,
  Wrench,
} from "lucide-react";
import { INNOVATION_DATA, type KanagiFeature } from "@/data/innovation";
import { LightboxModal, type LightboxSlide } from "@/components/ui/LightboxModal";
import { SectionHeader } from "@/components/ui/SectionHeader";

type FeatureFilter = "All" | KanagiFeature["category"];

export function InnovationClient() {
  const [filter, setFilter] = useState<FeatureFilter>("All");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const visibleFeatures =
    filter === "All"
      ? INNOVATION_DATA.keyFunctions
      : INNOVATION_DATA.keyFunctions.filter((f) => f.category === filter);

  const exhibitionSlides: LightboxSlide[] = INNOVATION_DATA.exhibitionsAndTalks.map((item) => ({
    src: item.image,
    title: item.title,
    subtitle: item.location,
    description: item.description,
  }));

  const categoryIcon = (cat: KanagiFeature["category"]) => {
    if (cat === "Preservation") return <FlaskConical className="h-4 w-4 text-amber-700" />;
    if (cat === "Safety") return <ShieldCheck className="h-4 w-4 text-emerald-700" />;
    return <Wrench className="h-4 w-4 text-sky-800" />;
  };

  return (
    <div className="bg-[#FDFBF7]">
      {/* Page Hero */}
      <section className="relative overflow-hidden bg-[#3B2516] text-white">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-cover bg-center opacity-15"
          style={{ backgroundImage: `url(${INNOVATION_DATA.images.grainBg})` }}
        />
        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full bg-amber-400/20 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-amber-300 ring-1 ring-amber-400/40">
                <Sparkles className="h-3.5 w-3.5" />
                <span>{INNOVATION_DATA.awardTitle}</span>
              </div>
              <div>
                <h1 className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
                  {INNOVATION_DATA.projectName}
                </h1>
                <p className="mt-1 text-base font-bold text-amber-300 sm:text-lg">
                  {INNOVATION_DATA.officialTitle}
                </p>
              </div>
              <p className="text-sm leading-relaxed text-stone-200 sm:text-base">
                {INNOVATION_DATA.story}
              </p>

              <p className="rounded-xl border border-amber-300/30 bg-black/30 p-3.5 text-xs leading-relaxed text-amber-100 sm:text-sm">
                <strong className="text-amber-300">Historic Distinction:</strong>{" "}
                {INNOVATION_DATA.soleDistinction}
              </p>

              <div className="grid gap-3 pt-1 sm:grid-cols-3">
                <div className="rounded-xl border border-white/15 bg-black/30 p-3.5">
                  <p className="font-display text-2xl font-bold text-amber-400">
                    Top 60
                  </p>
                  <p className="text-xs text-stone-300">
                    Out of {INNOVATION_DATA.totalNominations} nominations
                  </p>
                </div>
                <div className="rounded-xl border border-white/15 bg-black/30 p-3.5">
                  <p className="font-display text-xl font-bold text-amber-400">
                    Bharat Mandapam
                  </p>
                  <p className="text-xs text-stone-300">New Delhi · {INNOVATION_DATA.awardDate}</p>
                </div>
                <div className="rounded-xl border border-white/15 bg-black/30 p-3.5">
                  <p className="font-display text-2xl font-bold text-amber-400">Japan Visit</p>
                  <p className="text-xs text-stone-300">NIF Science Visit Opportunity</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-4 items-center">
              <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-xs">
                <img
                  src={INNOVATION_DATA.images.prototypeCutout}
                  alt="New Age KANAGI Prototype"
                  className="mx-auto max-h-72 object-contain drop-shadow-2xl"
                />
              </div>
              <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-xs">
                <img
                  src={INNOVATION_DATA.images.blazerPortrait}
                  alt="Viraj Sandip Shinde Young Scientist and Innovator"
                  className="mx-auto max-h-72 object-contain drop-shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INSPIRE-MANAK Context, Inspiration, Mentor & Press Links */}
      <section className="border-b border-[#E6DDD0] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="grid gap-8 lg:grid-cols-12 items-start">
            <div className="lg:col-span-7 space-y-6">
              <div className="overflow-hidden rounded-3xl border border-[#E6DDD0] bg-white shadow-lg">
                <img
                  src={INNOVATION_DATA.images.ministerFelicitation}
                  alt="Dr. Jitendra Singh felicitating Viraj Shinde at INSPIRE-MANAK National Ceremony at Bharat Mandapam"
                  className="w-full object-cover"
                />
                <div className="p-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-amber-700">
                    Ministry of Science &amp; Technology · {INNOVATION_DATA.venue}
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#0F2744]">
                    {INNOVATION_DATA.felicitationText}
                  </p>
                </div>
              </div>

              {/* Inspiration & Statewide Acclaim */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-amber-900">
                    Rooted in Indian Heritage
                  </p>
                  <p className="mt-2 font-devanagari text-sm leading-relaxed text-slate-700">
                    {INNOVATION_DATA.inspirationNote}
                  </p>
                </div>
                <div className="rounded-2xl border border-[#E6DDD0] bg-[#0F2744] p-5 text-white">
                  <p className="text-xs font-bold uppercase tracking-wider text-amber-300">
                    Statewide Acclaim · Tarun Bharat
                  </p>
                  <p className="mt-2 font-devanagari text-2xl font-bold text-amber-300">
                    &ldquo;{INNOVATION_DATA.proudQuote.marathi}&rdquo;
                  </p>
                  <p className="text-sm italic text-stone-200">
                    &ldquo;{INNOVATION_DATA.proudQuote.english}&rdquo;
                  </p>
                  <p className="mt-2 text-xs text-stone-300">
                    {INNOVATION_DATA.proudQuote.context}
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-5">
              <div className="rounded-2xl border border-[#E6DDD0] bg-white p-6 shadow-xs">
                <h2 className="font-display text-2xl font-bold text-[#0F2744]">
                  About INSPIRE-MANAK
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-700">
                  {INNOVATION_DATA.programOverview}
                </p>
                <p className="mt-3 rounded-xl bg-amber-50 p-3.5 text-sm font-semibold text-amber-950 ring-1 ring-amber-200">
                  {INNOVATION_DATA.japanVisitNote}
                </p>
              </div>

              {/* Mentor Tribute (UBN Live Dec 9, 2026) */}
              <div className="rounded-2xl border border-sky-200 bg-sky-50/70 p-5 shadow-2xs">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-900">
                  <GraduationCap className="h-4 w-4 text-amber-700" />
                  <span>Guru–Shishya Mentorship Honor</span>
                </div>
                <h3 className="mt-1.5 font-display text-lg font-bold text-[#0F2744]">
                  {INNOVATION_DATA.mentorTribute.mentorName} ({INNOVATION_DATA.mentorTribute.award})
                </h3>
                <p className="text-xs font-semibold text-amber-800">
                  {INNOVATION_DATA.mentorTribute.school}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-slate-700">
                  {INNOVATION_DATA.mentorTribute.note}
                </p>
              </div>

              <div className="overflow-hidden rounded-2xl border border-[#E6DDD0] bg-white shadow-xs">
                <img
                  src={INNOVATION_DATA.images.nationalBooth}
                  alt="Viraj demonstrating New Age KANAGI at INSPIRE-MANAK national booth"
                  className="aspect-[4/3] w-full object-cover object-top"
                />
                <p className="p-3.5 text-xs font-medium text-slate-700">
                  Demonstrating the working New Age KANAGI unit at the 12th INSPIRE-MANAK National Level Exhibition.
                </p>
              </div>
            </div>
          </div>

          {/* Direct Media Links Strip for KANAGI */}
          <div className="rounded-2xl border border-[#E6DDD0] bg-white p-4 shadow-2xs sm:p-5">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-center gap-2 text-sm font-bold text-[#0F2744]">
                <Award className="h-4 w-4 shrink-0 text-amber-700" />
                <span>Watch &amp; Read National Media Coverage of New Age KANAGI:</span>
              </div>
              <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
                {INNOVATION_DATA.mediaLinks.map((link) => (
                  <a
                    key={link.outlet}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] w-full items-center justify-between gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-3.5 py-2 text-xs font-bold text-[#0F2744] transition hover:bg-amber-200 sm:w-auto sm:justify-start"
                  >
                    <span>{link.label}</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive 10 Key Functions Explorer */}
      <section className="border-b border-[#E6DDD0] bg-[#F6F0E4]/55 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <SectionHeader
              eyebrow="10 Key Functions"
              title="How New Age KANAGI Protects Grains Without Chemicals"
              description="Filter the engineering, natural preservation, and child-safety features built into Viraj's prototype."
            />
            <div
              className="flex flex-nowrap gap-2 overflow-x-auto no-scrollbar pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0"
              role="tablist"
              aria-label="Filter KANAGI features"
            >
              {(["All", "Preservation", "Engineering", "Safety"] as FeatureFilter[]).map((tab) => (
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
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {visibleFeatures.map((feat, idx) => (
              <div
                key={feat.id}
                className="flex flex-col rounded-2xl border border-[#E6DDD0] bg-white p-5 shadow-2xs transition hover:border-amber-400 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-50">
                    {categoryIcon(feat.category)}
                  </span>
                  <span className="text-[11px] font-bold text-slate-400">
                    {idx + 1 < 10 ? `0${idx + 1}` : idx + 1}
                  </span>
                </div>
                <h3 className="mt-3 text-sm font-bold text-[#0F2744]">{feat.title}</h3>
                <p className="mt-1.5 flex-1 text-xs leading-relaxed text-slate-600">
                  {feat.description}
                </p>
                <span className="mt-3 inline-flex w-fit items-center gap-1 rounded-full bg-stone-100 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-slate-700">
                  <CheckCircle2 className="h-3 w-3 text-amber-600" />
                  {feat.category}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dr. Shivani Singh Quote & Public Speaker Feature */}
      <section className="border-b border-[#E6DDD0] bg-[#0F2744] text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-4 flex justify-center">
            <img
              src={INNOVATION_DATA.images.speakerCutout}
              alt="Viraj Shinde speaking with a microphone as a young public speaker"
              className="max-h-80 object-contain drop-shadow-2xl"
            />
          </div>
          <div className="lg:col-span-8 space-y-4">
            <span className="inline-block rounded-full bg-amber-400/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-300">
              Public Speaker &amp; Scientific Inspiration
            </span>
            <blockquote className="space-y-2">
              <p className="font-devanagari text-2xl font-bold leading-snug text-amber-300 sm:text-3xl">
                &ldquo;{INNOVATION_DATA.nifQuote.hindi}&rdquo;
              </p>
              <p className="font-display text-xl italic text-white">
                &ldquo;{INNOVATION_DATA.nifQuote.english}&rdquo;
              </p>
              <footer className="pt-2 text-sm text-stone-300">
                <strong className="text-white">{INNOVATION_DATA.nifQuote.author}</strong> —{" "}
                {INNOVATION_DATA.nifQuote.designation}
              </footer>
            </blockquote>
          </div>
        </div>
      </section>

      {/* Science Exhibitions, Patient Helping Trolley & VNIT Nagpur */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeader
            eyebrow="Science Exhibitions & Keynote Talks"
            title="From District Exhibits to IISc Bengaluru & Bharat Mandapam"
            description="Click any milestone card to view the full-resolution photograph in the viewer."
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {INNOVATION_DATA.exhibitionsAndTalks.map((item, idx) => (
              <button
                key={item.title}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#E6DDD0] bg-white text-left shadow-xs transition hover:border-amber-400 hover:shadow-lg"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-100">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover object-top transition duration-300 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-[#0F2744]/90 px-2.5 py-1 text-[11px] font-bold text-amber-300">
                    {item.tag}
                  </span>
                  <span className="absolute right-3 bottom-3 rounded-full bg-white/90 p-1.5 text-[#0F2744] opacity-0 shadow transition group-hover:opacity-100">
                    <Expand className="h-4 w-4" />
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-lg font-bold text-[#0F2744]">
                    {item.title}
                  </h3>
                  <p className="mt-1 flex items-center gap-1 text-xs font-semibold text-amber-800">
                    <MapPin className="h-3.5 w-3.5 shrink-0" />
                    {item.location}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <LightboxModal
        slides={exhibitionSlides}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onNavigate={setLightboxIdx}
      />
    </div>
  );
}
