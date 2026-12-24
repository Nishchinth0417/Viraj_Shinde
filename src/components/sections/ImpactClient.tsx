"use client";

import { useState } from "react";
import {
  CheckCircle2,
  Expand,
  HeartHandshake,
  MapPin,
  PhoneCall,
  Quote,
  Users,
} from "lucide-react";
import {
  CAMPAIGNS_DATA,
  CHILDLINE_1098_INFO,
  COMMUNITY_QUOTE,
  type CampaignCategory,
  type CampaignStory,
} from "@/data/campaigns";
import { RECOGNITION_DATA, type RecognitionItem } from "@/data/recognition";
import { LightboxModal, type LightboxSlide } from "@/components/ui/LightboxModal";
import { SectionHeader } from "@/components/ui/SectionHeader";

const CAMPAIGN_TABS: CampaignCategory[] = [
  "All",
  "Schools",
  "Villages & Families",
  "Shelter Homes & Counseling",
  "Online & Mentorship",
  "Cultural & Civic",
];

type OfficialFilter = "All" | RecognitionItem["category"];
const OFFICIAL_TABS: OfficialFilter[] = [
  "All",
  "Administration & Police",
  "Judiciary & Health",
  "Education",
  "Public Leaders",
  "Social Work",
];

export function ImpactClient() {
  const [campFilter, setCampFilter] = useState<CampaignCategory>("All");
  const [officialFilter, setOfficialFilter] = useState<OfficialFilter>("All");
  const [lightboxSlides, setLightboxSlides] = useState<LightboxSlide[]>([]);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const visibleCampaigns =
    campFilter === "All"
      ? CAMPAIGNS_DATA
      : CAMPAIGNS_DATA.filter((c) => c.category === campFilter);

  const visibleOfficials =
    officialFilter === "All"
      ? RECOGNITION_DATA.officials
      : RECOGNITION_DATA.officials.filter((o) => o.category === officialFilter);

  const openCampaignGallery = (camp: CampaignStory) => {
    const imgs = [camp.image, ...(camp.extraImages ?? [])];
    setLightboxSlides(
      imgs.map((src, i) => ({
        src,
        title: camp.title,
        subtitle: `${camp.location} · Photo ${i + 1} of ${imgs.length}`,
        description: camp.summary,
      }))
    );
    setLightboxIdx(0);
  };

  const openOfficialPhoto = (items: RecognitionItem[], idx: number) => {
    setLightboxSlides(
      items.map((o) => ({
        src: o.image,
        title: o.name,
        subtitle: o.role,
        description: o.note,
      }))
    );
    setLightboxIdx(idx);
  };

  return (
    <div className="bg-[#FDFBF7]">
      {/* Page Hero */}
      <section className="border-b border-[#E6DDD0] bg-[#0F2744] py-14 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <SectionHeader
            eyebrow="Childline 1098 & Community Advocacy"
            title="Social Impact Across Schools, Villages & Shelter Homes"
            description="From addressing 1,000+ students at Shivaji High School to door-to-door village counseling, Baal Gruha visits, and remote online guidance — Viraj's campaign is a grassroots movement of empathy."
            theme="dark"
          />
          <blockquote className="max-w-3xl rounded-2xl border-l-4 border-amber-400 bg-white/5 p-5 text-sm italic text-amber-100 sm:text-base">
            <div className="flex items-start gap-3">
              <Quote className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
              <span>&ldquo;{COMMUNITY_QUOTE.text}&rdquo;</span>
            </div>
          </blockquote>
        </div>
      </section>

      {/* Filterable Campaigns Grid */}
      <section className="border-b border-[#E6DDD0] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div
            className="flex flex-nowrap gap-2 overflow-x-auto no-scrollbar pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0"
            role="tablist"
            aria-label="Filter campaigns"
          >
            {CAMPAIGN_TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={campFilter === tab}
                onClick={() => setCampFilter(tab)}
                className={`min-h-[40px] shrink-0 cursor-pointer rounded-full px-4 py-2 text-xs font-bold ${
                  campFilter === tab
                    ? "bg-[#0F2744] text-white shadow-sm"
                    : "border border-[#E6DDD0] bg-white text-[#0F2744] hover:bg-amber-50"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleCampaigns.map((camp) => {
              const photoCount = 1 + (camp.extraImages?.length ?? 0);
              return (
                <button
                  key={camp.id}
                  type="button"
                  onClick={() => openCampaignGallery(camp)}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[#E6DDD0] bg-white text-left shadow-xs transition hover:border-amber-400 hover:shadow-lg"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-100">
                    <img
                      src={camp.image}
                      alt={camp.title}
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                    {camp.highlightMetric && (
                      <span className="absolute left-3 top-3 rounded-full bg-[#0F2744]/90 px-2.5 py-1 text-[11px] font-bold text-amber-300">
                        {camp.highlightMetric}
                      </span>
                    )}
                    <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-bold text-[#0F2744] shadow">
                      <Expand className="h-3 w-3" />
                      {photoCount > 1 ? `${photoCount} Photos` : "View"}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-amber-700">
                      {camp.category}
                    </span>
                    <h3 className="mt-1 font-display text-lg font-bold text-[#0F2744]">
                      {camp.title}
                    </h3>
                    {camp.subtitleHindi && (
                      <p className="font-devanagari text-xs font-semibold text-amber-800">
                        {camp.subtitleHindi}
                      </p>
                    )}
                    <p className="mt-2 flex-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
                      {camp.summary}
                    </p>
                    <p className="mt-3 flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-amber-700" />
                      {camp.location}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* CHILDLINE 1098 DEDICATED GUIDE */}
      <section
        id="childline-1098"
        className="scroll-mt-24 border-b border-[#E6DDD0] bg-gradient-to-br from-amber-50 via-yellow-50 to-amber-100/70 py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 rounded-3xl border-2 border-amber-400 bg-white p-6 shadow-md sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-4">
              <div className="flex items-center gap-4">
                <img
                  src={CHILDLINE_1098_INFO.badgeImage}
                  alt="Childline 1098 Logo"
                  className="h-20 w-20 rounded-2xl border border-amber-300 bg-amber-50 p-2 object-contain"
                />
                <div>
                  <span className="inline-block rounded-full bg-amber-400 px-3 py-0.5 text-xs font-extrabold text-[#0F2744]">
                    24×7 TOLL-FREE HELPLINE
                  </span>
                  <h2 className="mt-1 font-display text-3xl font-extrabold text-[#0F2744]">
                    Dial 1098
                  </h2>
                </div>
              </div>
              <p className="font-display text-xl font-bold text-amber-900">
                {CHILDLINE_1098_INFO.headline}
              </p>
              <p className="text-sm leading-relaxed text-slate-700">
                {CHILDLINE_1098_INFO.description}
              </p>
              <a
                href="tel:1098"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#0F2744] px-5 py-3 text-sm font-bold text-amber-300 transition hover:bg-[#1a3c66] sm:w-auto"
              >
                <PhoneCall className="h-4 w-4" />
                Call 1098 Emergency Helpline
              </a>
            </div>

            <div className="lg:col-span-7">
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#0F2744]">
                When Should You Call Childline 1098?
              </h3>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {CHILDLINE_1098_INFO.whenToCall.map((reason, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50/60 p-3.5 text-sm font-medium text-[#0F2744]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                    <span>{reason}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CIVIC & INSTITUTIONAL RECOGNITION */}
      <section id="recognition" className="scroll-mt-24 border-b border-[#E6DDD0] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <SectionHeader
            eyebrow="Architects of Community Progress"
            title={RECOGNITION_DATA.heading}
            description={RECOGNITION_DATA.subheading}
          />

          <div
            className="flex flex-nowrap gap-2 overflow-x-auto no-scrollbar pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0"
            role="tablist"
            aria-label="Filter civic recognition"
          >
            {OFFICIAL_TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={officialFilter === tab}
                onClick={() => setOfficialFilter(tab)}
                className={`min-h-[40px] shrink-0 cursor-pointer rounded-full px-4 py-2 text-xs font-bold ${
                  officialFilter === tab
                    ? "bg-[#0F2744] text-white shadow-sm"
                    : "border border-[#E6DDD0] bg-white text-[#0F2744] hover:bg-amber-50"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visibleOfficials.map((person, idx) => (
              <button
                key={person.name}
                type="button"
                onClick={() => openOfficialPhoto(visibleOfficials, idx)}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#E6DDD0] bg-white text-left shadow-2xs transition hover:border-amber-400 hover:shadow-md"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-100">
                  <img
                    src={person.image}
                    alt={`${person.name} — ${person.role}`}
                    className="h-full w-full object-cover object-top transition duration-300 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#0F2744] shadow-xs">
                    {person.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <h3 className="font-display text-base font-bold text-[#0F2744]">
                    {person.name}
                  </h3>
                  <p className="text-xs font-semibold text-amber-800">{person.role}</p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">{person.note}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* COMMUNITY ALLIES — PEOPLE FROM ALL WALKS OF LIFE */}
      <section className="bg-[#F6F0E4]/60 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex items-start gap-3">
            <Users className="mt-1 h-7 w-7 shrink-0 text-amber-700" />
            <SectionHeader
              eyebrow="Everyday Changemakers"
              title="Spreading Awareness Across All Walks of Life"
              description="Beyond institutions, Viraj shares Beyond Disability and Childline 1098 awareness directly with shopkeepers, teachers, prosthetic specialists, coaches, and local social workers."
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {RECOGNITION_DATA.communityAllies.map((ally) => (
              <div
                key={ally.role}
                className="flex items-center gap-4 rounded-2xl border border-[#E6DDD0] bg-white p-4 shadow-2xs"
              >
                <img
                  src={ally.image}
                  alt={ally.role}
                  className="h-20 w-20 shrink-0 rounded-xl object-cover object-top sm:h-24 sm:w-24"
                />
                <div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-amber-700">
                    <HeartHandshake className="h-3 w-3" /> Community Partner
                  </span>
                  <h3 className="font-display text-base font-bold text-[#0F2744]">{ally.role}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">{ally.description}</p>
                </div>
              </div>
            ))}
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
