# Viraj Shinde — Official Portfolio Website

Multi-page static Next.js portfolio for **Viraj Shinde** (INSPIRE-MANAK 12th Edition National Winner, Author of *Beyond Disability*, ISTSE International Rank 9 Scholar, Public Speaker, and Childline 1098 Youth Representative from Washim, Maharashtra).

## Routes
- `/` — Flagship Overview & Hero Story
- `/innovation` — *New Age KANAGI* (10 Interactive Features), INSPIRE-MANAK National Win, Patient Helping Trolley & Science Exhibitions
- `/book` — *Beyond Disability* Showcase, BriBooks Link & QR Code, and 8 Recommending Doctors
- `/impact` — 16 Childline 1098 Campaigns, 24×7 Helpline Guide, 18 Civic/Judicial/Police/Education Honors & Community Allies
- `/awards` — ISTSE Rank 9, Featured Distinctions, Searchable 75+ Certificate Vault, Stage Honors & Multi-Talent Gallery
- `/press` — Marathi, Hindi, English & TV Broadcast Archive with English Translations & Zoomable High-Res Scans
- `/contact` — Speaking Invitation Composer (Email + WhatsApp) & Direct Contact Details

## Local Development
```powershell
npm.cmd install
npm.cmd run dev
```

## Static Production Build (Deployable to Vercel, Netlify, or GitHub Pages)
```powershell
npm.cmd run build
```
The complete static site is exported to `out/`.

## Updating Social Links & Future Content
- **Social Media Links (YouTube, Instagram, Facebook)**: Edit `PROFILE.socialLinks` in `src/data/profile.ts`.
- **New Photos / Achievements**: Drop optimized `.webp`/`.jpg` files into `public/images/` and update the typed data modules under `src/data/`.
