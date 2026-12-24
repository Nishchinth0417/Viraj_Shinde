"use client";

import { useState, type FormEvent } from "react";
import {
  BookOpen,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Share2,
} from "lucide-react";
import { PROFILE } from "@/data/profile";
import { BOOK_DATA } from "@/data/book";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function ContactClient() {
  const [name, setName] = useState("");
  const [organization, setOrganization] = useState("");
  const [topic, setTopic] = useState("School Childline 1098 Awareness Camp");
  const [message, setMessage] = useState("");
  const [submittedVia, setSubmittedVia] = useState<string | null>(null);

  const buildFormattedBody = () =>
    [
      `Name: ${name || "(Not provided)"}`,
      `School / Organization: ${organization || "(Not provided)"}`,
      `Purpose: ${topic}`,
      "",
      `Message:`,
      message || "Hello, we would like to connect with Viraj Shinde.",
    ].join("\n");

  const handleEmailSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`[Viraj Shinde Portfolio] ${topic} — ${name || "Inquiry"}`);
    const body = encodeURIComponent(buildFormattedBody());
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSubmittedVia("email");
  };

  const handleWhatsAppSend = () => {
    const text = encodeURIComponent(buildFormattedBody());
    window.open(`https://wa.me/91${PROFILE.phone}?text=${text}`, "_blank", "noopener,noreferrer");
    setSubmittedVia("whatsapp");
  };

  return (
    <div className="bg-[#FDFBF7]">
      {/* Hero */}
      <section className="border-b border-[#E6DDD0] bg-[#0F2744] py-14 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Connect & Collaborate"
            title="Invite Viraj Shinde or Reach His Family Team"
            description="Reach out for Childline 1098 school awareness sessions, motivational speeches, science innovation showcases, media interviews, or Beyond Disability bulk book inquiries."
            theme="dark"
          />
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Left: Direct Contact & Channels */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl border border-[#E6DDD0] bg-white p-6 shadow-xs space-y-5">
              <h2 className="font-display text-2xl font-bold text-[#0F2744]">
                Direct Contact Details
              </h2>
              <ul className="space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-800">
                    <Phone className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Phone / WhatsApp
                    </p>
                    <a
                      href={PROFILE.phoneHref}
                      className="text-base font-bold text-[#0F2744] hover:text-amber-700"
                    >
                      +91 {PROFILE.phone}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-800">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Email
                    </p>
                    <a
                      href={PROFILE.emailHref}
                      className="break-all text-base font-bold text-[#0F2744] hover:text-amber-700"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-800">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Location
                    </p>
                    <p className="text-base font-semibold text-[#0F2744]">{PROFILE.location}</p>
                    <p className="text-xs text-slate-500">
                      Available for in-person events across Maharashtra &amp; online sessions nationwide
                    </p>
                  </div>
                </li>
              </ul>
            </div>

            {/* Social Links Card */}
            <div className="rounded-3xl border border-[#E6DDD0] bg-white p-6 shadow-xs space-y-4">
              <div className="flex items-center gap-2">
                <Share2 className="h-5 w-5 text-amber-700" />
                <h2 className="font-display text-xl font-bold text-[#0F2744]">
                  Official Channels &amp; Book Store
                </h2>
              </div>
              <div className="space-y-3">
                {PROFILE.socialLinks.map((social) =>
                  social.url ? (
                    <a
                      key={social.id}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-xl border border-amber-300 bg-amber-50/70 p-3.5 transition hover:bg-amber-100"
                    >
                      <div>
                        <p className="text-sm font-bold text-[#0F2744]">{social.platform}</p>
                        <p className="text-xs text-slate-600">{social.handle}</p>
                      </div>
                      <ExternalLink className="h-4 w-4 text-amber-800" />
                    </a>
                  ) : (
                    <div
                      key={social.id}
                      className="flex items-center justify-between rounded-xl border border-dashed border-[#D8CEBE] bg-stone-50 p-3.5"
                    >
                      <div>
                        <p className="text-sm font-bold text-[#0F2744]">{social.platform}</p>
                        <p className="text-xs text-slate-500">{social.handle}</p>
                      </div>
                      <span className="rounded-full bg-stone-200 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-slate-600">
                        Link Coming Soon
                      </span>
                    </div>
                  )
                )}
              </div>
            </div>

            {/* Quick Book QR */}
            <div className="flex items-center gap-4 rounded-3xl border border-amber-200 bg-amber-50/70 p-4 sm:p-5">
              <img
                src={BOOK_DATA.qrImage}
                alt="QR code for Beyond Disability on BriBooks"
                className="h-16 w-16 shrink-0 rounded-xl bg-white p-1.5 shadow-2xs object-contain sm:h-20 sm:w-20"
              />
              <div>
                <p className="inline-flex items-center gap-1 text-xs font-bold text-amber-900">
                  <BookOpen className="h-3.5 w-3.5" />
                  Beyond Disability
                </p>
                <p className="mt-0.5 text-xs text-slate-700">
                  Scan or visit BriBooks to support Viraj&apos;s social awareness mission.
                </p>
                <a
                  href={BOOK_DATA.buyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1.5 inline-flex items-center gap-1 text-xs font-bold text-[#0F2744] hover:underline"
                >
                  Open BriBooks <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>

          {/* Right: Speaking / Inquiry Composer */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleEmailSubmit}
              className="rounded-3xl border border-[#E6DDD0] bg-white p-6 shadow-sm sm:p-8 space-y-5"
            >
              <div>
                <h2 className="font-display text-2xl font-bold text-[#0F2744]">
                  Send an Invitation or Message
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Fill in the details below and send instantly via your email client or WhatsApp.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-bold uppercase tracking-wider text-[#0F2744]">
                    Your Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g., Principal / Coordinator Name"
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#D8CEBE] bg-[#FDFBF7] px-4 py-2.5 text-base text-[#0F2744] focus:border-amber-500 focus:bg-white focus:outline-none sm:text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="contact-org" className="block text-xs font-bold uppercase tracking-wider text-[#0F2744]">
                    School / NGO / Organization
                  </label>
                  <input
                    id="contact-org"
                    type="text"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="e.g., School, Media House, Event Name"
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#D8CEBE] bg-[#FDFBF7] px-4 py-2.5 text-base text-[#0F2744] focus:border-amber-500 focus:bg-white focus:outline-none sm:text-sm"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-topic" className="block text-xs font-bold uppercase tracking-wider text-[#0F2744]">
                  Inquiry Type
                </label>
                <select
                  id="contact-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#D8CEBE] bg-[#FDFBF7] px-4 py-2.5 text-base text-[#0F2744] focus:border-amber-500 focus:bg-white focus:outline-none sm:text-sm"
                >
                  <option>School Childline 1098 Awareness Camp</option>
                  <option>Motivational Speech / Keynote Invitation</option>
                  <option>Science Innovation Showcase (New Age KANAGI)</option>
                  <option>Beyond Disability Book / Bulk Copies Inquiry</option>
                  <option>Media Interview / Press Feature</option>
                  <option>Online Counseling / Young Writers Workshop</option>
                  <option>Other Collaboration</option>
                </select>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-bold uppercase tracking-wider text-[#0F2744]">
                  Message &amp; Preferred Dates *
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share event location (or online), audience size, tentative date, and how Viraj can contribute..."
                  className="mt-1.5 w-full rounded-xl border border-[#D8CEBE] bg-[#FDFBF7] px-4 py-3 text-base text-[#0F2744] focus:border-amber-500 focus:bg-white focus:outline-none sm:text-sm"
                />
              </div>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap">
                <button
                  type="submit"
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#0F2744] px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#193c66] sm:w-auto"
                >
                  <Send className="h-4 w-4 text-amber-400" />
                  Send via Email
                </button>
                <button
                  type="button"
                  onClick={handleWhatsAppSend}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-800 sm:w-auto"
                >
                  <MessageCircle className="h-4 w-4" />
                  Send via WhatsApp
                </button>
              </div>

              {submittedVia && (
                <p className="rounded-xl bg-emerald-50 p-3 text-xs font-semibold text-emerald-900 ring-1 ring-emerald-200">
                  {submittedVia === "whatsapp"
                    ? "Opened WhatsApp with your formatted message to +91 8329485365."
                    : `Opened your default email app addressed to ${PROFILE.email}.`}
                </p>
              )}
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
