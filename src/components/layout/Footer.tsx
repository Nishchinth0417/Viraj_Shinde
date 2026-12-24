import Link from "next/link";
import { Phone, Mail, MapPin, BookOpen, ExternalLink, HeartHandshake, Youtube } from "lucide-react";
import { NAV_ITEMS, PROFILE } from "@/data/profile";
import { BOOK_DATA } from "@/data/book";

export function Footer() {
  return (
    <footer className="border-t border-[#1D3B60] bg-[#0F2744] text-stone-200">
      {/* Motto strip */}
      <div className="border-b border-white/10 bg-[#09182B]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <div className="flex items-center gap-2.5 text-sm font-medium text-amber-300">
            <HeartHandshake className="h-4 w-4 shrink-0" />
            <span>&ldquo;{PROFILE.motto}&rdquo;</span>
          </div>
          <Link
            href="/impact#childline-1098"
            className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-4 py-1.5 text-xs font-bold text-[#0F2744] transition hover:bg-amber-300"
          >
            Dial 1098 · National 24×7 Child Helpline
          </Link>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        {/* Column 1: Bio */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <img
              src={PROFILE.avatarImage}
              alt={PROFILE.name}
              className="h-11 w-11 rounded-xl border border-amber-400/60 bg-[#09182B] object-cover object-top shadow-sm"
            />
            <div>
              <h2 className="font-display text-xl font-bold text-white">{PROFILE.name}</h2>
              <p className="text-xs text-amber-300">{PROFILE.vloggerHandle}</p>
            </div>
          </div>
          <p className="text-sm leading-relaxed text-stone-300">
            INSPIRE-MANAK 12th Edition National Winner, author of{" "}
            <em className="text-white">Beyond Disability</em>, ISTSE International Rank 9 scholar,
            public speaker, and Childline 1098 youth representative from Washim, Maharashtra.
          </p>
        </div>

        {/* Column 2: Explore */}
        <div>
          <h3 className="mb-4 text-xs font-bold uppercase tracking-wider text-amber-400">
            Explore Portfolio
          </h3>
          <ul className="space-y-2.5 text-sm">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-stone-300 transition hover:text-amber-300"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Book & Socials */}
        <div>
          <h3 className="mb-4 text-xs font-bold uppercase tracking-wider text-amber-400">
            Book &amp; Channels
          </h3>
          <div className="space-y-3 text-sm">
            <a
              href={BOOK_DATA.buyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-between gap-2 rounded-lg border border-amber-400/40 bg-white/5 px-3.5 py-2 font-semibold text-amber-300 transition hover:bg-amber-400 hover:text-[#0F2744]"
            >
              <span className="inline-flex items-center gap-2">
                <BookOpen className="h-4 w-4" />
                Buy Beyond Disability
              </span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <a
              href={PROFILE.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-between gap-2 rounded-lg border border-red-400/40 bg-red-600/20 px-3.5 py-2 font-semibold text-white transition hover:bg-red-600"
            >
              <span className="inline-flex items-center gap-2">
                <Youtube className="h-4 w-4 text-red-400" />
                @virajthevlogger
              </span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <p className="pt-1 text-xs text-stone-400">
              Instagram &amp; Facebook direct links will be added soon.
            </p>
          </div>
        </div>

        {/* Column 4: Contact */}
        <div>
          <h3 className="mb-4 text-xs font-bold uppercase tracking-wider text-amber-400">
            Connect &amp; Invitations
          </h3>
          <ul className="space-y-3 text-sm text-stone-300">
            <li>
              <a
                href={PROFILE.phoneHref}
                className="flex items-center gap-2.5 transition hover:text-amber-300"
              >
                <Phone className="h-4 w-4 shrink-0 text-amber-400" />
                <span>+91 {PROFILE.phone}</span>
              </a>
            </li>
            <li>
              <a
                href={PROFILE.emailHref}
                className="flex items-center gap-2.5 break-all transition hover:text-amber-300"
              >
                <Mail className="h-4 w-4 shrink-0 text-amber-400" />
                <span>{PROFILE.email}</span>
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
              <span>{PROFILE.location}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-stone-400 sm:flex-row sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} {PROFILE.name}. All rights reserved.</p>
          <p>Built with accessibility, inclusion, and child rights at heart.</p>
        </div>
      </div>
    </footer>
  );
}
