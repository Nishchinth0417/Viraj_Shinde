import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  ExternalLink,
  HeartHandshake,
  Lightbulb,
  MapPin,
  Mic,
  Newspaper,
  PhoneCall,
  PlayCircle,
  Quote,
  Sparkles,
  Trophy,
  CheckCircle2,
  Youtube,
} from "lucide-react";
import { PROFILE } from "@/data/profile";
import { INNOVATION_DATA } from "@/data/innovation";
import { BOOK_DATA } from "@/data/book";
import { CAMPAIGNS_DATA, CHILDLINE_1098_INFO } from "@/data/campaigns";
import { RECOGNITION_DATA } from "@/data/recognition";
import { FEATURED_HONORS, EXAM_BADGES } from "@/data/awards";
import { PRESS_ITEMS } from "@/data/press";
import { TALENTS_DATA } from "@/data/talents";
import { SectionHeader } from "@/components/ui/SectionHeader";

export default function HomePage() {
  const topCampaigns = CAMPAIGNS_DATA.slice(0, 4);
  const topOfficials = RECOGNITION_DATA.officials.slice(0, 6);
  const topPress = PRESS_ITEMS.filter((p) =>
    [
      "tarun-bharat-national-top60",
      "hitavada-national-video",
      "loksatta-nitin-gadkari",
      "youthisthan-ramanujan-story",
    ].includes(p.id)
  );
  const quickTalents = TALENTS_DATA.cards.slice(0, 8);

  return (
    <div className="bg-[#FDFBF7]">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden border-b border-[#E6DDD0] bg-editorial-grid">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-amber-300/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 -left-24 h-80 w-80 rounded-full bg-sky-900/10 blur-3xl"
        />

        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Copy */}
            <div className="lg:col-span-7 space-y-6">
              <div className="hidden lg:inline-flex flex-wrap items-center gap-2 rounded-full border border-amber-300 bg-amber-50 px-3.5 py-1.5 text-xs font-bold text-[#0F2744] shadow-xs">
                <Trophy className="h-3.5 w-3.5 text-amber-600" />
                <span>INSPIRE-MANAK 12th Edition National Winner (DST, Govt. of India)</span>
              </div>

              {/* Mobile-only Hero Speaker Image (between badge and heading) */}
              <div className="lg:hidden">
                <div className="mx-auto max-w-[260px] overflow-hidden rounded-3xl border-2 border-amber-300/70 bg-gradient-to-b from-[#0F2744] to-[#09182B] px-4 pt-4 shadow-xl">
                  <img
                    src={PROFILE.speakerCutout}
                    alt="Viraj Shinde speaking with a microphone"
                    className="mx-auto max-h-64 w-auto object-contain object-bottom drop-shadow-2xl"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <h1 className="font-display text-4xl font-extrabold tracking-tight text-[#0F2744] sm:text-5xl lg:text-6xl">
                  {PROFILE.name}
                </h1>
                <p className="text-lg font-semibold text-amber-800 sm:text-xl">
                  {PROFILE.tagline}
                </p>
              </div>

              <p className="text-base leading-relaxed text-slate-700 sm:text-lg">
                {PROFILE.bio}
              </p>

              <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                {PROFILE.missionParagraph}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center">
                <Link
                  href="/innovation"
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#0F2744] px-5 py-3 text-sm font-bold text-white shadow-md transition hover:bg-[#193c66] sm:w-auto"
                >
                  <Lightbulb className="h-4 w-4 text-amber-400" />
                  Explore New Age KANAGI
                </Link>

                <a
                  href={BOOK_DATA.buyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-amber-400 px-5 py-3 text-sm font-bold text-[#0F2744] shadow-sm transition hover:bg-amber-300 sm:w-auto"
                >
                  <BookOpen className="h-4 w-4" />
                  Get Beyond Disability
                </a>

                <Link
                  href="/contact"
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[#0F2744]/25 bg-white px-5 py-3 text-sm font-bold text-[#0F2744] transition hover:border-[#0F2744] hover:bg-stone-50 sm:w-auto"
                >
                  <Mic className="h-4 w-4 text-amber-700" />
                  Invite Viraj to Speak
                </Link>
              </div>

              {/* Location & Meta */}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-xs font-medium text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-amber-700" />
                  {PROFILE.location}
                </span>
                <a
                  href={PROFILE.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-bold text-red-700 hover:underline"
                >
                  <Youtube className="h-4 w-4 text-red-600" />
                  {PROFILE.vloggerHandle}
                  <ExternalLink className="h-3 w-3" />
                </a>
                <span className="inline-flex items-center gap-1.5">
                  <HeartHandshake className="h-3.5 w-3.5 text-amber-700" />
                  Childline 1098 Youth Representative
                </span>
              </div>
            </div>

            {/* Right Portrait */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md">
                <div className="overflow-hidden rounded-3xl border-4 border-white bg-[#7A3528] shadow-2xl">
                  <img
                    src={PROFILE.heroPortrait}
                    alt="Viraj Shinde seated proudly with his trophies and medals"
                    className="aspect-[3/4] w-full object-cover object-top"
                  />
                </div>
                {/* Floating NIF Japan Card */}
                <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:-left-6 rounded-2xl border border-amber-200 bg-white/95 p-4 shadow-xl backdrop-blur">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                      <Award className="h-6 w-6" />
                    </span>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-amber-700">
                        Bharat Mandapam · NIF Japan Visit
                      </p>
                      <p className="text-sm font-bold text-[#0F2744]">
                        India&apos;s Top 60 out of 11,47,343+
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Journey of Resilience Card (from Loksatta & UBN Live) */}
          <div className="mt-12 rounded-3xl border border-amber-200 bg-white/90 p-6 shadow-xs sm:p-7">
            <div className="grid gap-4 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8 space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider text-amber-800">
                  {PROFILE.resilienceStory.heading}
                </p>
                <p className="text-sm leading-relaxed text-slate-700">
                  {PROFILE.resilienceStory.summary}
                </p>
              </div>
              <div className="lg:col-span-4 space-y-2 border-t border-stone-200 pt-3 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0 text-xs">
                <p className="font-bold text-[#0F2744]">
                  {PROFILE.resilienceStory.familySupport}
                </p>
                <p className="font-medium text-amber-900">
                  {PROFILE.resilienceStory.mentorNote}
                </p>
              </div>
            </div>
          </div>

          {/* 4-Photo Action Strip */}
          <div className="mt-14 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {PROFILE.heroStrip.map((item, idx) => (
              <figure
                key={idx}
                className="group overflow-hidden rounded-2xl border border-[#E6DDD0] bg-white shadow-xs transition hover:shadow-md"
              >
                <div className="aspect-[4/3] overflow-hidden bg-stone-100">
                  <img
                    src={item.image}
                    alt={item.caption}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                </div>
                <figcaption className="p-2.5 text-xs font-medium text-slate-700">
                  {item.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 2. IMPACT METRICS BAR */}
      <section className="bg-[#0F2744] text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-3.5 px-4 py-8 sm:gap-6 sm:px-6 sm:py-10 lg:grid-cols-4 lg:px-8">
          {PROFILE.stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xs sm:p-5"
            >
              <p className="font-display text-2xl font-extrabold text-amber-400 sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1 text-xs font-bold text-white sm:text-sm">{stat.label}</p>
              <p className="mt-1 text-[11px] leading-relaxed text-stone-300 sm:text-xs">
                {stat.sublabel}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. INNOVATION SPOTLIGHT — NEW AGE KANAGI */}
      <section className="relative overflow-hidden border-b border-[#E6DDD0] bg-[#3E2718] text-stone-100">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-cover bg-center opacity-15"
          style={{ backgroundImage: `url(${INNOVATION_DATA.images.grainBg})` }}
        />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-6">
              <SectionHeader
                eyebrow="Young Scientist & Innovator"
                title={`${INNOVATION_DATA.projectName} — INSPIRE-MANAK National Winner`}
                description={INNOVATION_DATA.story}
                theme="dark"
              />

              <div className="grid gap-3 sm:grid-cols-2">
                {INNOVATION_DATA.keyFunctions.slice(0, 6).map((feat) => (
                  <div
                    key={feat.id}
                    className="flex items-start gap-2.5 rounded-xl border border-amber-200/15 bg-black/25 p-3"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                    <div>
                      <p className="text-sm font-bold text-white">{feat.title}</p>
                      <p className="text-xs text-stone-300">{feat.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* NIF Scientist Quote */}
              <blockquote className="rounded-2xl border-l-4 border-amber-400 bg-black/30 p-5">
                <p className="font-devanagari text-lg font-bold text-amber-300 sm:text-xl">
                  &ldquo;{INNOVATION_DATA.nifQuote.hindi}&rdquo;
                </p>
                <p className="mt-1 text-sm italic text-stone-200">
                  &ldquo;{INNOVATION_DATA.nifQuote.english}&rdquo;
                </p>
                <footer className="mt-2 text-xs font-semibold text-stone-300">
                  — {INNOVATION_DATA.nifQuote.author}, {INNOVATION_DATA.nifQuote.designation}
                </footer>
              </blockquote>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="/innovation"
                  className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-5 py-3 text-sm font-bold text-[#0F2744] shadow-md transition hover:bg-amber-300"
                >
                  View All 10 KANAGI Features &amp; Exhibitions
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-12 sm:items-end">
                <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-xs sm:col-span-5">
                  <img
                    src={INNOVATION_DATA.images.prototypeCutout}
                    alt="New Age KANAGI protective grain storage container prototype"
                    className="mx-auto max-h-56 w-auto object-contain drop-shadow-xl sm:max-h-64"
                  />
                  <p className="mt-2 text-center text-xs font-semibold text-amber-300">
                    New Age KANAGI Prototype
                  </p>
                </div>
                <div className="overflow-hidden rounded-2xl border border-white/15 shadow-xl sm:col-span-7">
                  <img
                    src={INNOVATION_DATA.images.nationalBooth}
                    alt="Viraj Shinde presenting New Age KANAGI at 12th INSPIRE-MANAK National Exhibition"
                    className="h-64 w-full object-cover object-top sm:h-72"
                  />
                </div>
              </div>
              <figure className="overflow-hidden rounded-2xl border border-white/15 bg-black/35 shadow-xl">
                <img
                  src={INNOVATION_DATA.images.ministerFelicitation}
                  alt="Viraj Shinde felicitated by Union Minister Dr. Jitendra Singh at INSPIRE-MANAK National Ceremony"
                  className="aspect-[16/9] w-full object-cover"
                />
                <figcaption className="px-4 py-3 text-xs text-stone-200">
                  <strong className="text-amber-300">{INNOVATION_DATA.awardDate}:</strong>{" "}
                  {INNOVATION_DATA.felicitationText}
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* 4. AUTHOR SPOTLIGHT — BEYOND DISABILITY */}
      <section className="border-b border-[#E6DDD0] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Book Cover + QR */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="relative w-full max-w-sm rounded-3xl border border-amber-200 bg-gradient-to-br from-amber-50 via-white to-sky-50 p-6 shadow-xl">
                <div className="mx-auto w-56 overflow-hidden rounded-2xl shadow-2xl ring-1 ring-black/10">
                  <img
                    src={BOOK_DATA.coverImage}
                    alt="Beyond Disability book cover written by Viraj Shinde"
                    className="w-full object-cover"
                  />
                </div>
                <div className="mt-5 rounded-xl bg-[#0F2744] px-4 py-3 text-center text-xs font-bold text-amber-300">
                  {BOOK_DATA.awardBadge}
                </div>
                <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-[#E6DDD0] bg-white p-3">
                  <img
                    src={BOOK_DATA.qrImage}
                    alt="QR Code to buy Beyond Disability on BriBooks"
                    className="h-16 w-16 shrink-0 rounded-lg border border-stone-200 object-contain"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold text-[#0F2744]">Published by {BOOK_DATA.publisher}</p>
                    <p className="mt-0.5 text-[11px] text-slate-600">
                      Scan QR or click below to order on BriBooks
                    </p>
                    <a
                      href={BOOK_DATA.buyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1.5 inline-flex items-center gap-1 text-xs font-bold text-amber-700 hover:underline"
                    >
                      Open BriBooks Store <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Book Details & Doctor Preview */}
            <div className="lg:col-span-7 space-y-6">
              <SectionHeader
                eyebrow="National Best Author"
                title={`‘${BOOK_DATA.title}’ — A Voice for Every Child`}
                description="Through honest storytelling and Childline 1098 awareness, Viraj's debut book equips children, parents, and educators to build a kinder, barrier-free India."
              />

              <div className="grid gap-3 sm:grid-cols-2">
                {BOOK_DATA.whyToRead.slice(0, 6).map((point, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 rounded-xl border border-[#E6DDD0] bg-white p-3.5 shadow-2xs"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                    <p className="text-sm font-medium text-[#0F2744]">{point}</p>
                  </div>
                ))}
              </div>

              {/* Doctors strip */}
              <div className="rounded-2xl border border-sky-200 bg-sky-50/70 p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-[#0F2744]">
                  Recommended by 8 Leading Medical Specialists
                </p>
                <p className="mt-1 text-sm text-slate-700">
                  Endorsed by top orthopedic surgeons, pediatric surgeons, ophthalmologists, and physicians across Mumbai, Nagpur, Akola &amp; Washim.
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  {BOOK_DATA.doctors.slice(0, 5).map((doc) => (
                    <span
                      key={doc.name}
                      className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#0F2744] ring-1 ring-sky-200"
                    >
                      {doc.name} ({doc.city})
                    </span>
                  ))}
                  <span className="text-xs font-bold text-amber-800">+3 more</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={BOOK_DATA.buyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-5 py-3 text-sm font-bold text-[#0F2744] shadow-sm transition hover:bg-amber-300"
                >
                  <BookOpen className="h-4 w-4" />
                  Order on BriBooks
                  <ExternalLink className="h-4 w-4" />
                </a>
                <Link
                  href="/book"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0F2744] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#1a3c66]"
                >
                  Read Full Book Guide &amp; Doctor Endorsements
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. SOCIAL IMPACT & CHILDLINE 1098 */}
      <section className="border-b border-[#E6DDD0] bg-[#F6F0E4]/60 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <SectionHeader
              eyebrow="Childline 1098 & Grassroots Outreach"
              title="From Rural Classrooms to Shelter Homes"
              description="Viraj leads school assemblies, village campaigns, Baal Gruha counseling, disability-scheme guidance, and online mentorship across Maharashtra."
            />
            <Link
              href="/impact"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#0F2744] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#1a3c66]"
            >
              Explore All 16 Campaigns
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {topCampaigns.map((camp) => (
              <article
                key={camp.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-[#E6DDD0] bg-white shadow-xs transition hover:shadow-lg"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-stone-100">
                  <img
                    src={camp.image}
                    alt={camp.title}
                    className="h-full w-full object-cover"
                  />
                  {camp.highlightMetric && (
                    <span className="absolute left-3 top-3 rounded-full bg-[#0F2744]/90 px-2.5 py-1 text-[11px] font-bold text-amber-300 backdrop-blur-xs">
                      {camp.highlightMetric}
                    </span>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-amber-700">
                    {camp.category}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-bold text-[#0F2744]">
                    {camp.title}
                  </h3>
                  {camp.subtitleHindi && (
                    <p className="font-devanagari text-xs font-semibold text-amber-800">
                      {camp.subtitleHindi}
                    </p>
                  )}
                  <p className="mt-2 flex-1 text-xs leading-relaxed text-slate-600">
                    {camp.summary}
                  </p>
                  <p className="mt-3 flex items-center gap-1 text-[11px] font-semibold text-slate-500">
                    <MapPin className="h-3 w-3 text-amber-700" />
                    {camp.location}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {/* Childline 1098 Quick Banner */}
          <div className="rounded-3xl border-2 border-amber-400 bg-gradient-to-r from-amber-50 via-yellow-50 to-amber-100 p-6 sm:p-8 shadow-sm">
            <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
              <div className="flex items-start gap-4">
                <img
                  src={CHILDLINE_1098_INFO.badgeImage}
                  alt="Childline 1098 Night & Day Logo"
                  className="h-16 w-16 shrink-0 rounded-2xl border border-amber-300 bg-white p-1.5 shadow-xs object-contain"
                />
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-wider text-amber-900">
                    24×7 Toll-Free Emergency Child Helpline — India
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-bold text-[#0F2744]">
                    {CHILDLINE_1098_INFO.headline}
                  </h3>
                  <p className="mt-1.5 max-w-2xl text-sm text-slate-700">
                    {CHILDLINE_1098_INFO.description}
                  </p>
                </div>
              </div>
              <Link
                href="/impact#childline-1098"
                className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#0F2744] px-5 py-3 text-sm font-bold text-amber-300 transition hover:bg-[#1a3c66]"
              >
                <PhoneCall className="h-4 w-4" />
                When to Dial 1098
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CIVIC & INSTITUTIONAL RECOGNITION */}
      <section className="border-b border-[#E6DDD0] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <SectionHeader
              eyebrow="Architects of Community Progress"
              title="Appreciated Across Every Pillar of Society"
              description={RECOGNITION_DATA.subheading}
            />
            <Link
              href="/impact#recognition"
              className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-amber-800 hover:text-[#0F2744]"
            >
              See all 18 Civic Honors &amp; Community Allies
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {topOfficials.map((person) => (
              <div
                key={person.name}
                className="flex gap-4 rounded-2xl border border-[#E6DDD0] bg-white p-4 shadow-2xs transition hover:shadow-md"
              >
                <img
                  src={person.image}
                  alt={person.name}
                  className="h-24 w-24 shrink-0 rounded-xl object-cover object-top"
                />
                <div className="min-w-0">
                  <span className="inline-block rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-amber-900">
                    {person.category}
                  </span>
                  <h3 className="mt-1 text-sm font-bold text-[#0F2744]">
                    {person.name}
                  </h3>
                  <p className="text-xs font-medium text-amber-800">{person.role}</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 line-clamp-3">
                    {person.note}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. AWARDS, OLYMPIADS & PRESS PREVIEW */}
      <section className="border-b border-[#E6DDD0] bg-[#0F2744] py-16 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <SectionHeader
              eyebrow="Milestones of Merit"
              title="National Awards, Global Ranks & Media Coverage"
              description="From International Rank 9 in ISTSE and Gold Medals in Ramanujan Math Olympiad to front-page features with Union Ministers."
              theme="dark"
            />
            <div className="flex flex-wrap gap-3">
              <Link
                href="/awards"
                className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-4 py-2.5 text-sm font-bold text-[#0F2744] transition hover:bg-amber-300"
              >
                <Trophy className="h-4 w-4" />
                70+ Certificates Vault
              </Link>
              <Link
                href="/press#videos"
                className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-red-700"
              >
                <PlayCircle className="h-4 w-4" />
                Watch TV9 &amp; News Videos
              </Link>
              <Link
                href="/press"
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-white/20"
              >
                <Newspaper className="h-4 w-4 text-amber-300" />
                Press Room
              </Link>
            </div>
          </div>

          {/* 4 Featured Honors */}
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {FEATURED_HONORS.map((honor) => (
              <div
                key={honor.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/5"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#09182B]">
                  <img
                    src={honor.image}
                    alt={honor.title}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
                    {honor.badge}
                  </span>
                  <h3 className="mt-1 font-display text-lg font-bold text-white">
                    {honor.title}
                  </h3>
                  <p className="mt-2 flex-1 text-xs leading-relaxed text-stone-300">
                    {honor.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Exam Badges Ticker */}
          <div className="flex flex-wrap gap-2">
            {EXAM_BADGES.map((badge) => (
              <span
                key={badge}
                className="rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-xs font-semibold text-amber-200"
              >
                {badge}
              </span>
            ))}
          </div>

          {/* Press Highlights Row — Direct Verified Online Sources */}
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {topPress.map((item) => (
              <a
                key={item.id}
                href={item.sourceUrl ?? "/press"}
                target={item.sourceUrl ? "_blank" : undefined}
                rel={item.sourceUrl ? "noopener noreferrer" : undefined}
                className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white text-[#0F2744] transition hover:-translate-y-0.5 hover:shadow-xl"
              >
                <div className="aspect-[16/10] overflow-hidden bg-stone-100">
                  <img
                    src={item.image}
                    alt={item.englishHeadline}
                    className="h-full w-full object-cover object-top transition duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <div className="flex items-center justify-between text-[11px] font-bold text-amber-800">
                    <span className="truncate">{item.publication}</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0 text-slate-400 group-hover:text-[#0F2744]" />
                  </div>
                  <h4 className="mt-1.5 text-sm font-bold leading-snug text-[#0F2744]">
                    {item.englishHeadline}
                  </h4>
                  <p className="mt-1 font-devanagari text-xs text-slate-500 line-clamp-1">
                    {item.originalHeadline}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 8. MULTI-TALENT ALL-ROUNDER */}
      <section className="border-b border-[#E6DDD0] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid items-center gap-8 rounded-3xl border border-amber-200 bg-gradient-to-br from-amber-50 via-[#FDFBF7] to-amber-100/60 p-6 sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-4">
              <p className="inline-flex items-center gap-1.5 rounded-full bg-[#0F2744] px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-300">
                <Sparkles className="h-3.5 w-3.5" />
                Beyond Academics · All-Rounder
              </p>
              <h2 className="font-display text-3xl font-bold text-[#0F2744] sm:text-4xl">
                {TALENTS_DATA.modelingSpotlight.title}
              </h2>
              <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
                {TALENTS_DATA.modelingSpotlight.body}
              </p>
              <blockquote className="flex items-start gap-3 rounded-2xl bg-[#0F2744] p-4 text-sm font-medium italic text-amber-200">
                <Quote className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
                <span>&ldquo;{TALENTS_DATA.modelingSpotlight.quote}&rdquo;</span>
              </blockquote>
            </div>
            <div className="lg:col-span-5 grid grid-cols-2 gap-3">
              <img
                src={TALENTS_DATA.modelingSpotlight.images[0]}
                alt="Viraj Shinde walking the ramp at Rising Star fashion show"
                className="col-span-2 aspect-[16/10] w-full rounded-2xl object-cover shadow-md"
              />
              <img
                src={TALENTS_DATA.modelingSpotlight.images[1]}
                alt="Viraj Shinde modeling on fashion runway"
                className="aspect-[4/3] w-full rounded-2xl object-cover shadow-sm"
              />
              <img
                src={TALENTS_DATA.modelingSpotlight.images[2]}
                alt="Viraj Shinde honored at Kids Fashionista"
                className="aspect-[4/3] w-full rounded-2xl object-cover shadow-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {quickTalents.map((talent) => (
              <div
                key={talent.id}
                className="overflow-hidden rounded-2xl border border-[#E6DDD0] bg-white shadow-2xs"
              >
                <div className="aspect-[4/3] overflow-hidden bg-stone-100">
                  <img
                    src={talent.image}
                    alt={talent.title}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-3.5">
                  <h3 className="text-sm font-bold text-[#0F2744]">{talent.title}</h3>
                  <p className="mt-1 text-xs text-slate-600 line-clamp-2">
                    {talent.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/awards#talents"
              className="inline-flex items-center gap-2 rounded-xl border border-[#0F2744] px-5 py-3 text-sm font-bold text-[#0F2744] transition hover:bg-[#0F2744] hover:text-white"
            >
              Explore Full Multi-Talent Gallery &amp; Awards
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 9. SPEAKING & COLLABORATION CTA */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-gradient-to-br from-[#0F2744] via-[#153459] to-[#09182B] p-8 text-center text-white shadow-2xl sm:p-12">
            <p className="text-xs font-bold uppercase tracking-widest text-amber-300">
              Schools · Science Exhibitions · Youth Conclaves · NGOs
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">
              Invite Viraj Shinde to Inspire Your Students or Audience
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-stone-300 sm:text-base">
              Book a Childline 1098 awareness camp, book-writing session, motivational keynote, or
              science innovation showcase — in person across Maharashtra or online nationwide.
            </p>
            <div className="mt-7 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Link
                href="/contact"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-amber-400 px-6 py-3.5 text-sm font-bold text-[#0F2744] shadow-md transition hover:bg-amber-300 sm:w-auto"
              >
                Send an Invitation / Inquiry
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={PROFILE.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-white/20 sm:w-auto"
              >
                WhatsApp: +91 {PROFILE.phone}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
