import { img, type ImageKey } from "./imageMap";

export interface StatItem {
  value: string;
  label: string;
  sublabel: string;
}

export interface SocialLink {
  id: string;
  platform: string;
  handle: string;
  url: string | null;
  note: string;
}

export const PROFILE = {
  name: "Viraj Shinde",
  fullName: "Viraj Sandip Shinde",
  school: "The World School, Washim, Maharashtra",
  tagline: "Author, Poet, Child Counselor, Social Activist & Young Scientist",
  shortRole:
    "INSPIRE-MANAK Top 60 National Winner · Author of Beyond Disability · Childline 1098 Youth Representative",
  age: 13,
  location: "Washim, Maharashtra, India",
  phone: "8329485365",
  phoneHref: "tel:+918329485365",
  whatsappHref:
    "https://wa.me/918329485365?text=Hello%20Viraj%20Shinde%20Team%2C%20I%20would%20like%20to%20connect%20regarding%20a%20speaking%20session%20or%20collaboration.",
  email: "shantanushinde365@gmail.com",
  emailHref: "mailto:shantanushinde365@gmail.com",
  vloggerHandle: "Viraj The Vlogger !",
  youtubeUrl: "https://www.youtube.com/@virajthevlogger",
  avatarImage: "/images/viraj-avatar.webp",
  heroPortrait: "/images/viraj-hero.webp",
  blazerCutout: img("img_109"),
  speakerCutout: img("img_120"),
  bio: "A specially-abled (permanently multiple disabled) 13-year-old young author, poet, and national-award-winning child scientist from Washim, Maharashtra, Viraj Sandip Shinde is also a celebrated motivator, public speaker, and youth representative for Childline Counseling 1098 across Maharashtra through his award-winning book Beyond Disability.",
  missionParagraph:
    "Recognized as one of the youngest inspiring social workers of India, he is dedicated to helping and motivating children from classes to masses who suffer within Indian schools and society. Through his book Beyond Disability, his national-winning innovation Kanagi: A Grain Protective Care Unit, and his Childline 1098 campaigns, he works relentlessly to transform societal attitudes toward disabled children.",
  resilienceStory: {
    heading: "A Journey of Unstoppable Resilience",
    summary:
      "Born with congenital scoliosis and hip dislocation, Viraj underwent three major surgeries between the ages of 2 and 12. With unwavering support at every step from his mother Chaitali Shinde and elder brother Shantanu Shinde—alongside inspiring guidance from mentors like State Teacher Awardee Principal Vijay Bhad—Viraj turned every physical challenge into fuel for academic, scientific, literary, and social excellence.",
    familySupport: "Supported by Mother Chaitali Shinde & Elder Brother Shantanu Shinde",
    mentorNote: "Mentored by State Teacher Awardee Principal Vijay Bhad · The World School, Washim",
  },
  motto: "Every child deserves a safe, respected, and supported space.",
  featuredQuotes: [
    {
      original: "विराज दिव्यांग नहीं है, दिव्यांग तो समाज की सोच है।",
      translation: "Viraj is not disabled; it is society's mindset that is disabled.",
      author: "Dr. Shivani Singh",
      role: "Scientist, National Innovation Foundation (NIF), India",
    },
    {
      original: "विराज, प्राउड ऑफ यू!",
      translation: "Viraj, Proud of You!",
      author: "State Acclaim (Tarun Bharat)",
      role: "Celebrating Viraj's Top 60 National INSPIRE-MANAK Honor at Bharat Mandapam",
    },
    {
      original:
        "Disability occurs in the minds of narrow mentality, not in the body — so erase it first.",
      translation: null,
      author: "Viraj Shinde",
      role: "Author & Child Rights Advocate",
    },
  ],
  stats: [
    {
      value: "Top 60",
      label: "Out of 11,47,343+ Nominees",
      sublabel: "INSPIRE-MANAK 12th National Winner · Bharat Mandapam, New Delhi",
    },
    {
      value: "Rank 9",
      label: "International ISTSE",
      sublabel: "Global scholarship Olympiad across Math, Science & English",
    },
    {
      value: "1,000+",
      label: "Students Reached",
      sublabel: "Single-camp Childline 1098 awareness reach in Washim",
    },
    {
      value: "75+",
      label: "Awards & Certificates",
      sublabel: "Olympiads, national science, writing & stage honors",
    },
  ] as StatItem[],
  heroStrip: [
    {
      image: img("img_267"),
      caption: "Community Childline 1098 & Beyond Disability outreach stall in Washim",
    },
    {
      image: img("img_256"),
      caption: "Felicitated by civic dignitaries and police officials",
    },
    {
      image: img("img_245"),
      caption: "Conducting an interactive Childline 1098 school awareness session",
    },
    {
      image: img("img_234"),
      caption: "Honored on a national stage in New Delhi as a young author",
    },
  ],
  socialLinks: [
    {
      id: "youtube",
      platform: "YouTube",
      handle: "@virajthevlogger — Viraj The Vlogger !",
      url: "https://www.youtube.com/@virajthevlogger",
      note: "Childline 1098 awareness camps, science projects, poetry & award-winning Ganpati vlogs",
    },
    {
      id: "bribooks",
      platform: "BriBooks Store",
      handle: "Beyond Disability (Published Book)",
      url: "https://www.bribooks.com/bookstore/beyond-disablity",
      note: "Official online bookstore listing for Viraj's award-winning book",
    },
    {
      id: "instagram",
      platform: "Instagram",
      handle: "Viraj The Vlogger (link pending)",
      url: null,
      note: "Daily inspiration, campaign reels & innovation updates",
    },
    {
      id: "facebook",
      platform: "Facebook",
      handle: "Viraj Shinde (link pending)",
      url: null,
      note: "Press updates, village drives & community outreach",
    },
  ] as SocialLink[],
};

export const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/innovation", label: "Innovation" },
  { href: "/book", label: "Book" },
  { href: "/impact", label: "Social Impact" },
  { href: "/awards", label: "Awards" },
  { href: "/press", label: "Press" },
  { href: "/contact", label: "Contact" },
] as const;

export type HighlightPhoto = {
  image: string;
  key?: ImageKey;
  title: string;
  caption: string;
};
