import { img } from "./imageMap";

export type PressCategory =
  | "All"
  | "National & Union Ministers"
  | "INSPIRE-MANAK & Science"
  | "Childline 1098 & Book"
  | "TV & Online Media";

export interface PressItem {
  id: string;
  publication: string;
  language: "Marathi" | "Hindi" | "English" | "TV Broadcast";
  category: Exclude<PressCategory, "All">;
  publishedDate?: string;
  originalHeadline: string;
  englishHeadline: string;
  summary: string;
  image: string;
  companionImages?: string[];
  sourceUrl?: string;
  sourceLabel?: string;
}

export interface FeaturedVideo {
  id: string;
  youtubeId: string;
  channel: string;
  originalTitle: string;
  englishTitle: string;
  summary: string;
  watchUrl: string;
}

export interface VerifiedWebLink {
  id: string;
  outlet: string;
  type: "Online Article" | "Video Report" | "YouTube Broadcast" | "YouTube Channel";
  date?: string;
  title: string;
  summary: string;
  url: string;
}

export const FEATURED_YOUTUBE_VIDEOS: FeaturedVideo[] = [
  {
    id: "tv9-marathi-kanagi",
    youtubeId: "M7pJ2KshuLc",
    channel: "TV9 Marathi",
    originalTitle:
      "Washim | Viraj Shinde | पारंपरिक कणगीला आधुनिक विज्ञानाची जोड; वाशिमच्या विराजची दिल्लीत भरारी",
    englishTitle:
      "TV9 Marathi: Blending Traditional Kanagi with Modern Science — Washim's Viraj Soars to New Delhi",
    summary:
      "Maharashtra's leading news network TV9 Marathi covers 13-year-old Viraj Shinde's journey from Washim to New Delhi's Bharat Mandapam with his chemical-free New Age KANAGI grain storage unit.",
    watchUrl: "https://www.youtube.com/watch?v=M7pJ2KshuLc",
  },
  {
    id: "vatsgulma-live-top60",
    youtubeId: "Om6h2vx79eI",
    channel: "Vatsgulma Live (News Network)",
    originalTitle:
      "वाशिमच्या विराजची दिल्लीत भरारी! धान्य संरक्षणाच्या नवकल्पनेला देशातील टॉप-६० मध्ये स्थान!",
    englishTitle:
      "Vatsgulma Live: Washim's Viraj Flies High in Delhi — Grain Preservation Innovation Enters India's Top 60",
    summary:
      "Dedicated news broadcast spotlighting Viraj's selection into India's prestigious INSPIRE-MANAK Top 60 innovations and the pride it brought to Washim district.",
    watchUrl: "https://www.youtube.com/watch?v=Om6h2vx79eI",
  },
];

export const VERIFIED_WEB_FEATURES: VerifiedWebLink[] = [
  {
    id: "web-tarunbharat",
    outlet: "Tarun Bharat",
    type: "Online Article",
    date: "Oct 21, 2026",
    title: "Viraj Shinde's INSPIRE-MANAK Top 60 Innovation at Bharat Mandapam — “Viraj, Proud of You!”",
    summary:
      "Marathi news report celebrating Viraj Sandip Shinde's Kanagi: A Grain Protective Care Unit inspired by Punyashlok Ahilyadevi Holkar's farmer-welfare vision.",
    url: "https://www.tarunbharat.net/Encyc/2026/10/21/viraj-shinde-inspire-manak-innovation.html",
  },
  {
    id: "web-hitavada",
    outlet: "The Hitavada",
    type: "Video Report",
    date: "2026",
    title: "13-Year-Old Viraj Shinde from Washim, Maharashtra Earns National Recognition",
    summary:
      "Central India's premier English daily spotlights Viraj's inspiring national recognition on its official Facebook video broadcast.",
    url: "https://www.facebook.com/hitavada/videos/13-year-old-viraj-shinde-from-washim-maharashtra-has-earned-national-recognition/1367689076429345/",
  },
  {
    id: "web-loksatta",
    outlet: "Loksatta (Indian Express Group)",
    type: "Online Article",
    title: "Union Minister Nitin Gadkari Praises Specially-Abled Viraj Shinde in Nagpur",
    summary:
      "Covers Viraj's meeting with Union Minister Nitin Gadkari alongside mother Chaitali and brother Shantanu, detailing his courage through three surgeries.",
    url: "https://www.loksatta.com/nagpur/nitin-gadkari-praises-disabled-viraj-in-nagpur-news-mnb-82-amy-95-5180918/",
  },
  {
    id: "web-youthisthan",
    outlet: "Youthisthan Foundation",
    type: "Online Article",
    title: "Viraj Shinde: Triumphing Over Adversity, Inspiring the Nation",
    summary:
      "National English feature story celebrating Viraj's Gold Medal victory in The Ramanujan Mathematics Challenge 2022 at age 10.",
    url: "https://www.youthisthanfoundation.org/post/viraj-shinde-triumphing-over-adversity-inspiring-the-nation",
  },
];

export const PRESS_ITEMS: PressItem[] = [
  {
    id: "tarun-bharat-national-top60",
    publication: "Tarun Bharat (तरुण भारत — Online & Print)",
    language: "Marathi",
    category: "INSPIRE-MANAK & Science",
    publishedDate: "21 Oct 2026",
    originalHeadline: "वाशिमच्या विराजची 'भारत मंडपम'मध्ये टॉप-६० नवकल्पनांमध्ये झेप — “विराज, प्राउड ऑफ यू!”",
    englishHeadline: "Tarun Bharat: Viraj's Kanagi Enters India's Top 60 at Bharat Mandapam — “Viraj, Proud of You!”",
    summary:
      "Reports on Viraj Sandip Shinde's historic Top 60 selection at the 12th National INSPIRE-MANAK Exhibition in New Delhi with his chemical-free 'Kanagi: A Grain Protective Care Unit', inspired by Punyashlok Ahilyadevi Holkar's ideals for farmer welfare.",
    image: img("img_098"),
    companionImages: [img("img_088"), img("img_197")],
    sourceUrl:
      "https://www.tarunbharat.net/Encyc/2026/10/21/viraj-shinde-inspire-manak-innovation.html",
    sourceLabel: "Read Full Article on Tarun Bharat",
  },
  {
    id: "hitavada-national-video",
    publication: "The Hitavada (Official Video Feature)",
    language: "English",
    category: "TV & Online Media",
    publishedDate: "2026",
    originalHeadline: "13-Year-Old Viraj Shinde from Washim, Maharashtra Has Earned National Recognition",
    englishHeadline: "The Hitavada Video: 13-Year-Old Viraj Shinde Earns National Recognition",
    summary:
      "Premier English daily The Hitavada profiles 13-year-old Viraj Shinde from Washim, Maharashtra, spotlighting his remarkable national achievement at INSPIRE-MANAK and his unstoppable spirit.",
    image: img("img_088"),
    companionImages: [img("img_098")],
    sourceUrl:
      "https://www.facebook.com/hitavada/videos/13-year-old-viraj-shinde-from-washim-maharashtra-has-earned-national-recognition/1367689076429345/",
    sourceLabel: "Watch Video on The Hitavada (Facebook)",
  },
  {
    id: "loksatta-nitin-gadkari",
    publication: "Loksatta & Satavedh (लोकसत्ता · सत्तावेध)",
    language: "Marathi",
    category: "National & Union Ministers",
    originalHeadline: "Nitin Gadkari : १२ वर्षांच्या विराजमध्ये 'विशेष' टॅलेंट, गडकरींनी केले कौतुक!",
    englishHeadline: "Loksatta & Satavedh: Union Minister Nitin Gadkari Praises Viraj's Extraordinary Talent in Nagpur",
    summary:
      "Union Minister Nitin Gadkari met Viraj, his mother Chaitali Shinde, and elder brother Shantanu Shinde in Nagpur, admiring how Viraj overcame congenital scoliosis and hip dislocation across three surgeries (ages 2–12) to shine in academics, singing, stand-up comedy, poetry, Beyond Disability, and Childline 1098 outreach.",
    image: img("img_227"),
    companionImages: [img("img_228"), img("img_229"), img("img_220")],
    sourceUrl:
      "https://www.loksatta.com/nagpur/nitin-gadkari-praises-disabled-viraj-in-nagpur-news-mnb-82-amy-95-5180918/",
    sourceLabel: "Read Full Article on Loksatta",
  },
  {
    id: "youthisthan-ramanujan-story",
    publication: "Youthisthan Foundation (National Feature)",
    language: "English",
    category: "TV & Online Media",
    originalHeadline: "Viraj Shinde: Triumphing Over Adversity, Inspiring the Nation",
    englishHeadline: "Youthisthan Foundation: Triumphing Over Adversity & Winning Ramanujan Math Gold",
    summary:
      "National English profile celebrating 10-year-old Viraj winning the Gold Medal in The Ramanujan Mathematics Challenge 2022, transforming physical challenges into a beacon of resilience for young learners across India.",
    image: img("img_015"),
    companionImages: [img("img_013"), img("img_014"), img("img_016"), img("img_010"), img("img_008"), img("img_011"), img("img_009"), img("img_033")],
    sourceUrl:
      "https://www.youthisthanfoundation.org/post/viraj-shinde-triumphing-over-adversity-inspiring-the-nation",
    sourceLabel: "Read Full Story on Youthisthan Foundation",
  },
  {
    id: "ubn-live-top60-and-mentor",
    publication: "UBN Live / UBN Lokshahi",
    language: "Marathi",
    category: "INSPIRE-MANAK & Science",
    publishedDate: "14 Oct & 9 Dec 2026",
    originalHeadline:
      "वाशिमचा लाडका बालवैज्ञानिक विराज शिंदे याने वाशिमचे नाव सुवर्णाक्षरांनी दिल्लीत कोरले! · सक्षम गुरू अन् उत्तम शिष्य",
    englishHeadline:
      "UBN Live: Sole Orthopedic Specially-Abled Student in India's Top 60 & Tribute to Mentor Principal Vijay Bhad",
    summary:
      "Two landmark late-2026 reports: Oct 14 celebrated Viraj etching Washim's name in golden letters at Bharat Mandapam as the sole orthopedic specially-abled student in the National Top 60; Dec 9 honored the inspiring Guru–Shishya mentorship between Viraj and State Teacher Awardee Principal Vijay Bhad.",
    image: img("img_204"),
    companionImages: [img("img_192"), img("img_195")],
  },
  {
    id: "nitin-gadkari-hindi",
    publication: "Regional Hindi Daily, Nagpur",
    language: "Hindi",
    category: "National & Union Ministers",
    originalHeadline:
      "केंद्रीय सड़क परिवहन एवं राजमार्ग मंत्री नितिन गडकरी ने की तारीफ — १२ वर्षीय विराज में है 'खास' हुनर",
    englishHeadline: "Union Minister Nitin Gadkari Applauds 12-Year-Old Viraj's Special Gift",
    summary:
      "Detailed Hindi feature highlighting Viraj's stand-up comedy, poetry, swimming, tabla, chess, national math awards, and his mother Chaitali Shinde's request to appoint him as a Childline 1098 brand ambassador.",
    image: img("img_226"),
    companionImages: [img("img_225")],
  },
  {
    id: "ajinkya-bharat-state-science",
    publication: "Ajinkya Bharat (अजिंक्य भारत)",
    language: "Marathi",
    category: "INSPIRE-MANAK & Science",
    originalHeadline: "अडथळ्यांची शर्यत पार करत विराजची राज्यस्तरावर धडक!",
    englishHeadline: "Overcoming Every Hurdle, Viraj Storms into the State-Level Science Competition!",
    summary:
      "Profiles Viraj's multi-faceted achievements and state-level selection as a child scientist, quoting judges who praised his unstoppable determination.",
    image: img("img_208"),
  },
  {
    id: "deshonnati-inspire",
    publication: "Deshonnati & Punyanagari (देशोन्नती · पुण्यनगरी)",
    language: "Marathi",
    category: "INSPIRE-MANAK & Science",
    originalHeadline: "बाल वैज्ञानिक विराजच्या पाठीवर शिक्षक आ. सरनाईक यांनी दिली कौतुकाची थाप",
    englishHeadline: "MLC Kiranrao Sarnaik Felicitates Child Scientist Viraj on National Grain Storage Selection",
    summary:
      "Washim front-page coverage celebrating Viraj's selection for the National INSPIRE-MANAK showcase in New Delhi and felicitation alongside his family.",
    image: img("img_175"),
    companionImages: [img("img_186")],
  },
  {
    id: "ajinkya-bharat-inspire-state",
    publication: "Ajinkya Bharat · Tarun Bharat · Mahabhoomi",
    language: "Marathi",
    category: "INSPIRE-MANAK & Science",
    originalHeadline: "दिव्यांग बालवैज्ञानिक विराजची राज्यस्तरावर निवड!",
    englishHeadline: "Specially-Abled Child Scientist Viraj Selected for State-Level INSPIRE Award!",
    summary:
      "Highlights NIF Scientist Dr. Shivani Singh's praise for Viraj at the Yavatmal–Washim–Buldhana district showcase where only 11 models were chosen out of 100+ entries.",
    image: img("img_200"),
    companionImages: [img("img_198"), img("img_196"), img("img_199")],
  },
  {
    id: "navrashtra-navbharat-lokmat-inspire",
    publication: "Navrashtra · Navbharat · Lokmat Samachar",
    language: "Hindi",
    category: "INSPIRE-MANAK & Science",
    originalHeadline:
      "दिव्यांग बाललेखक विराज का इंस्पायर अवॉर्ड के लिए चयन — 3 जिलों से 11 बाल वैज्ञानिकों का चयन",
    englishHeadline: "Three Leading Dailies Celebrate Viraj's INSPIRE Award State Selection",
    summary:
      "Coverage across Navrashtra, Navbharat, and Lokmat Samachar noting that Viraj was the sole specially-abled child scientist chosen among 11 qualifiers across 3 districts for the Bhandara/Lakhpur state round.",
    image: img("img_203"),
    companionImages: [img("img_202"), img("img_201")],
  },
  {
    id: "delhi-national-author-matrubhumi",
    publication: "Matrubhumi · Navbharat · Vidarbha Dastak",
    language: "Marathi",
    category: "National & Union Ministers",
    originalHeadline:
      "वाशिमच्या बाल लेखकाचा देशाच्या राजधानीत सन्मान — बालपणीच साहित्य क्षेत्रात दैदिप्यमान कामगिरी",
    englishHeadline: "Washim's Young Author Viraj Shinde Honored in India's Capital, New Delhi",
    summary:
      "Multiple front-page clippings across Matrubhumi, Navbharat, and Dainik Vidarbha Dastak covering Viraj's national recognition in New Delhi for his literary work Beyond Disability.",
    image: img("img_037"),
    companionImages: [img("img_036"), img("img_043"), img("img_035"), img("img_038"), img("img_042")],
  },
  {
    id: "lokmat-navrashtra-childline-dhanaj",
    publication: "Lokmat & Navrashtra (लोकमत · नवराष्ट्र)",
    language: "Marathi",
    category: "Childline 1098 & Book",
    originalHeadline: "चाईल्डलाईन समुपदेशन कार्यशाळेला प्रतिसाद — धनज येथे विद्यार्थ्यांसाठी कार्यशाळा",
    englishHeadline: "Overwhelming Response to Viraj's Childline 1098 Counseling Workshops in Dhanaj & Washim",
    summary:
      "Reports on Viraj's village and school workshops teaching students how to seek protection through the 24x7 toll-free Childline 1098 helpline.",
    image: img("img_034"),
    companionImages: [img("img_041"), img("img_040"), img("img_045"), img("img_039")],
  },
  {
    id: "education-officer-shabaski",
    publication: "Ajinkya Bharat & Washim Press",
    language: "Marathi",
    category: "Childline 1098 & Book",
    originalHeadline:
      "वाशिमच्या शिक्षणाधिकाऱ्यांकडून विराज शिंदेला विशेष शाबासकी — 'बियाँड डिसएबेलिटी'मधील संघर्षमय कहाणीच्या नायकाचे कौतुक!",
    englishHeadline: "Washim Education Officer Applauds Viraj Shinde for Beyond Disability & Counseling Work",
    summary:
      "Highlights formal commendation by Washim Zilla Parishad Education Officers for Viraj's inspiring book, academic consistency, and school counseling outreach.",
    image: img("img_181"),
    companionImages: [img("img_182"), img("img_183"), img("img_190")],
  },
  {
    id: "ramanujan-math-press",
    publication: "Dainik Bhaskar & Nagpur Press",
    language: "Marathi",
    category: "INSPIRE-MANAK & Science",
    originalHeadline:
      "रामानुजन मॅथेमॅटिक्स चॅलेंजमध्ये नागपूरचा दिव्यांग मुलगा अव्वल — वाशिमच्या शिंदे बंधूंच्या नेत्रदीपक कामगिरीचा गुणगौरव",
    englishHeadline: "Viraj Tops Ramanujan Mathematics Challenge & Shinde Brothers Honored in Washim",
    summary:
      "Press coverage celebrating Viraj's 1st prize / gold medal in the national Ramanujan Mathematics Challenge and recognition of the Shinde brothers' academic excellence.",
    image: img("img_046"),
    companionImages: [img("img_047"), img("img_048")],
  },
  {
    id: "zee-24-taas-ganpati",
    publication: "ZEE 24 Taas & Lok Shevay News",
    language: "TV Broadcast",
    category: "TV & Online Media",
    originalHeadline:
      "देखाव्यातून साकारलं पंढरपूर — ११ वर्षीय दिव्यांग विराज शिंदेने बाप्पाच्या देखाव्यातून दिला पंढरपूर वारीचा संदेश",
    englishHeadline: "ZEE 24 Taas & Regional News Channels Feature Viraj's Pandharpur Wari Ganpati Showcase",
    summary:
      "Television news channels praised Viraj for crafting an intricate, culturally rich Pandharpur Wari Ringan Sohala tableau during Ganeshotsav.",
    image: img("img_207"),
    companionImages: [img("img_206"), img("img_209")],
  },
];
