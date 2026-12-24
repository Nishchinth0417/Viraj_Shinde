import { img } from "./imageMap";

export interface TalentCard {
  id: string;
  title: string;
  category: "Stage & Modeling" | "Music & Arts" | "Sports & Adventure" | "Literary & Science";
  description: string;
  image: string;
}

export const TALENTS_DATA = {
  intro:
    "Alongside academics and scientific innovation, Viraj is a vibrant all-rounder who shines on fashion runways, cultural stages, sports arenas, and creative writing desks. His confidence and versatility have earned recognition at prestigious national and government platforms.",
  modelingSpotlight: {
    title: "Rewriting the Runway — Modeling & Confidence",
    quote:
      "Disability is not a limitation, but a different kind of strength — and on every ramp he walks, he rewrites what beauty and courage truly mean.",
    body: "Modeling is often seen as a field beyond the reach of specially-abled youth, yet Viraj proves otherwise. Winner of Rising Star of Nagpur and the Reliance Fashion Walk, he walks every ramp with pride and purpose — challenging stereotypes and showing that true presence comes from confidence, not conformity.",
    images: [img("img_075"), img("img_074"), img("img_025")],
  },
  cards: [
    {
      id: "chess",
      title: "Chess",
      category: "Sports & Adventure",
      description: "Competitive district-level chess player sharpening analytical thinking and focus.",
      image: img("img_083"),
    },
    {
      id: "tabla",
      title: "Classical Tabla",
      category: "Music & Arts",
      description: "Trained in Hindustani percussion and certified by Akhil Bharatiya Gandharva Mahavidyalaya Mandal, Mumbai.",
      image: img("img_084"),
    },
    {
      id: "climbing",
      title: "Climbing & Fitness",
      category: "Sports & Adventure",
      description: "Fearlessly takes on physical fitness challenges, inspiring peers with grit and joy.",
      image: img("img_085"),
    },
    {
      id: "poetry",
      title: "Creative Writing & Poetry",
      category: "Literary & Science",
      description: "Independently authored Beyond Disability with an upcoming original poetry collection on the way.",
      image: img("img_091"),
    },
    {
      id: "cycling",
      title: "Cycling",
      category: "Sports & Adventure",
      description: "Active outdoor cyclist embracing independence and everyday adventure.",
      image: img("img_079"),
    },
    {
      id: "swimming",
      title: "Swimming",
      category: "Sports & Adventure",
      description: "Confident swimmer breaking barriers in aquatic sports.",
      image: img("img_076"),
    },
    {
      id: "go-karting",
      title: "Go-Karting",
      category: "Sports & Adventure",
      description: "Loves the thrill of speed, steering, and motorsport adventure.",
      image: img("img_078"),
    },
    {
      id: "singing",
      title: "Singing & Stage Performance",
      category: "Stage & Modeling",
      description: "Award-winning stage vocalist and performer celebrated on television and school platforms.",
      image: img("img_081"),
    },
    {
      id: "fancy-dress",
      title: "Fancy Dress & Dramatic Arts",
      category: "Stage & Modeling",
      description: "Creative historical, patriotic, and space-themed character portrayals winning top honors.",
      image: img("img_080"),
    },
    {
      id: "ganpati-decor",
      title: "Ganpati Pandharpur Wari Showcase",
      category: "Music & Arts",
      description: "Crafted a celebrated Pandharpur Wari tableau featured on ZEE 24 Taas and regional news channels.",
      image: img("img_207"),
    },
    {
      id: "science-models",
      title: "Hands-On Science Models",
      category: "Literary & Science",
      description: "Builds working models for Homi Bhabha, NTSE, and state/national science exhibitions.",
      image: img("img_087"),
    },
    {
      id: "author-desk",
      title: "Digital Writing & Research",
      category: "Literary & Science",
      description: "Writes stories, poems, and scripts independently while mentoring classmates in digital learning.",
      image: img("img_082"),
    },
  ] as TalentCard[],
  extraGallery: [
    { caption: "J.N. Tata Auditorium, IISc Bengaluru", image: img("img_067") },
    { caption: "Space Astronaut Fancy Dress", image: img("img_073") },
    { caption: "Patriotic Independence Artwork", image: img("img_064") },
    { caption: "Mythological Character Portrayal", image: img("img_057") },
    { caption: "Traditional Cultural Attire", image: img("img_053") },
    { caption: "Armed Forces & Civic Salute", image: img("img_056") },
    { caption: "Young Soldier Tribute", image: img("img_052") },
    { caption: "Indian Classical Costume", image: img("img_065") },
    { caption: "Festive Art & Drawing", image: img("img_058") },
    { caption: "All India Kids Premier League", image: img("img_070") },
    { caption: "Science & Craft Workshop", image: img("img_069") },
    { caption: "Public Speech at Podium", image: img("img_061") },
    { caption: "Medal & Certificate Celebration", image: img("img_049") },
    { caption: "Certificate of Excellence", image: img("img_060") },
    { caption: "National Olympiad Medal", image: img("img_050") },
    { caption: "Stage Performance & Applause", image: img("img_062") },
    { caption: "Heritage & Cultural Tour", image: img("img_072") },
    { caption: "Carnival & Festival Joy", image: img("img_071") },
  ],
};
