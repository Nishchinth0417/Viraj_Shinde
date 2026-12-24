import type { Metadata } from "next";
import Link from "next/link";
import {
  BookOpen,
  CheckCircle2,
  ExternalLink,
  Feather,
  HeartPulse,
  PhoneCall,
  Sparkles,
  Stethoscope,
} from "lucide-react";
import { BOOK_DATA } from "@/data/book";
import { CHILDLINE_1098_INFO } from "@/data/campaigns";
import { SectionHeader } from "@/components/ui/SectionHeader";

export const metadata: Metadata = {
  title: "Beyond Disability — Book & Medical Endorsements",
  description:
    "National Best Author Award-winning book Beyond Disability by Viraj Shinde, published by BriBooks — recommended by 8 leading doctors and dedicated to Childline 1098 awareness.",
};

export default function BookPage() {
  return (
    <div className="bg-[#FDFBF7]">
      {/* Hero */}
      <section className="border-b border-[#E6DDD0] bg-gradient-to-br from-[#0F2744] via-[#133258] to-[#09182B] text-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="w-64 sm:w-72 overflow-hidden rounded-2xl border-4 border-amber-300/60 shadow-2xl">
                <img
                  src={BOOK_DATA.coverImage}
                  alt="Beyond Disability front cover written by Viraj Shinde"
                  className="w-full object-cover"
                />
              </div>
              <div className="mt-5 flex w-full max-w-xs flex-col items-center gap-3 rounded-2xl border border-white/15 bg-white/10 p-4 text-center backdrop-blur-xs sm:w-auto sm:max-w-none sm:flex-row sm:gap-4 sm:text-left">
                <img
                  src={BOOK_DATA.qrImage}
                  alt="Scan QR code to buy Beyond Disability"
                  className="h-20 w-20 rounded-xl bg-white p-1.5 object-contain"
                />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-amber-300">
                    Scan to Order
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-white">
                    Published by {BOOK_DATA.publisher}
                  </p>
                  <p className="text-xs text-stone-300">Direct online bookstore link</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <span className="inline-flex items-center gap-2 rounded-full bg-amber-400/20 px-3.5 py-1.5 text-xs font-bold text-amber-300 ring-1 ring-amber-400/40">
                <Sparkles className="h-3.5 w-3.5" />
                {BOOK_DATA.awardBadge}
              </span>
              <h1 className="font-display text-4xl font-extrabold sm:text-5xl">
                ‘{BOOK_DATA.title}’
              </h1>
              <p className="text-base leading-relaxed text-stone-200 sm:text-lg">
                Authored independently by {BOOK_DATA.author} and published globally by{" "}
                {BOOK_DATA.publisher}, <em>{BOOK_DATA.title}</em> shines an honest light on the
                realities faced by differently-abled children, exposes child neglect, promotes
                inclusive classrooms, and empowers every young reader with knowledge of India&apos;s
                24×7 emergency helpline — Childline 1098.
              </p>

              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a
                  href={BOOK_DATA.buyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-amber-400 px-6 py-3.5 text-sm font-bold text-[#0F2744] shadow-md transition hover:bg-amber-300 sm:w-auto"
                >
                  <BookOpen className="h-4 w-4" />
                  Order Beyond Disability on BriBooks
                  <ExternalLink className="h-4 w-4" />
                </a>
                <Link
                  href="/contact"
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3.5 text-sm font-bold text-white transition hover:bg-white/20 sm:w-auto"
                >
                  Request Bulk / School Copies
                </Link>
              </div>

              <div className="flex items-start gap-3 rounded-2xl border border-amber-400/30 bg-amber-400/10 p-4 text-sm text-amber-100">
                <Feather className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" />
                <p>
                  <strong className="text-amber-300">Coming Next:</strong>{" "}
                  {BOOK_DATA.upcomingBookNote}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why To Read & 10 Core Themes */}
      <section className="border-b border-[#E6DDD0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid gap-12 lg:grid-cols-2">
          <div className="space-y-6">
            <SectionHeader
              eyebrow="Why To Read?"
              title="8 Reasons Every Family & School Should Read It"
            />
            <ul className="space-y-3">
              {BOOK_DATA.whyToRead.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50/70 p-4"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0F2744] text-xs font-bold text-amber-300">
                    {idx + 1}
                  </span>
                  <span className="text-sm font-semibold text-[#0F2744]">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-6">
            <SectionHeader
              eyebrow="Inside the Pages"
              title="10 Core Themes Covered in Beyond Disability"
            />
            <ul className="space-y-3">
              {BOOK_DATA.coreThemes.map((theme, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 rounded-2xl border border-[#E6DDD0] bg-white p-4 shadow-2xs"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                  <span className="text-sm text-slate-700">{theme}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 8 Recommending Medical Experts */}
      <section className="border-b border-[#E6DDD0] bg-[#F6F0E4]/60 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeader
            eyebrow="Medical Endorsements"
            title="Recommended by Leading Doctors Across Maharashtra"
            description={BOOK_DATA.medicalEndorsementHeadline}
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {BOOK_DATA.doctors.map((doc) => (
              <article
                key={doc.name}
                className="overflow-hidden rounded-2xl border border-[#E6DDD0] bg-white shadow-xs transition hover:shadow-lg"
              >
                <div className="aspect-square overflow-hidden bg-stone-100">
                  <img
                    src={doc.image}
                    alt={`${doc.name} (${doc.specialty}, ${doc.city}) with Viraj Shinde and Beyond Disability`}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="p-4">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-700">
                    <Stethoscope className="h-3.5 w-3.5" />
                    <span>{doc.city}</span>
                  </div>
                  <h3 className="mt-1 font-display text-base font-bold text-[#0F2744]">
                    {doc.name}
                  </h3>
                  <p className="text-xs text-slate-600">{doc.specialty}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Back Cover & Childline 1098 Callout */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 rounded-3xl border border-[#E6DDD0] bg-white p-6 shadow-sm sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <img
                src={BOOK_DATA.backCoverComposite}
                alt="Beyond Disability back cover and Childline 1098 information sheet"
                className="w-full rounded-2xl border border-stone-200 shadow-md"
              />
            </div>
            <div className="lg:col-span-6 space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-900">
                <HeartPulse className="h-3.5 w-3.5" />
                Book With a Mission
              </div>
              <h2 className="font-display text-3xl font-bold text-[#0F2744]">
                Every Copy Spreads Childline 1098 Awareness
              </h2>
              <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
                {CHILDLINE_1098_INFO.description}
              </p>
              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap">
                <a
                  href={BOOK_DATA.buyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#0F2744] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#1a3c66] sm:w-auto"
                >
                  Buy on BriBooks
                  <ExternalLink className="h-4 w-4" />
                </a>
                <Link
                  href="/impact#childline-1098"
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-amber-400 bg-amber-50 px-5 py-3 text-sm font-bold text-[#0F2744] transition hover:bg-amber-100 sm:w-auto"
                >
                  <PhoneCall className="h-4 w-4 text-amber-800" />
                  Read Full Childline 1098 Guide
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
