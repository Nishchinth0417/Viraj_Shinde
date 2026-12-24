import { img } from "./imageMap";

export type AwardCategory =
  | "All"
  | "Olympiads & STEM"
  | "Literary & Speaking"
  | "Arts, Sports & Modeling"
  | "Civic & Social Honors";

export interface CertificateItem {
  id: string;
  title: string;
  category: Exclude<AwardCategory, "All">;
  image: string;
}

export interface StageMoment {
  id: string;
  caption: string;
  image: string;
}

export const FEATURED_HONORS = [
  {
    id: "inspire-national",
    badge: "National Winner",
    title: "INSPIRE-MANAK 12th Edition (DST, Govt. of India)",
    stat: "1st Tier out of 11,47,343 Nominees",
    description:
      "National Winner for New Age KANAGI, felicitated by Union Minister Dr. Jitendra Singh and selected for the NIF Japan Science Visit.",
    image: img("img_098"),
  },
  {
    id: "istse-rank-9",
    badge: "International Rank 9",
    title: "Indian School Talent Search Exam (ISTSE)",
    stat: "Global Top 10",
    description:
      "Outshone global competitors across Mental Ability, Mathematics, Science, and English to achieve International Rank 9 in ISTSE.",
    image: img("img_210"),
    emblem: img("img_211"),
  },
  {
    id: "ramanujan-gold",
    badge: "Gold Medalist · National Rank 1",
    title: "Youthisthan Foundation Ramanujan Mathematics Challenge",
    stat: "National Gold & Distinction",
    description:
      "Won gold medals and top national ranks across Ramanujan Mathematics Challenge, AICTSD, Aryabhatta, SOF, NTSE, Homi Bhabha, and Space Olympiads.",
    image: img("img_134"),
  },
  {
    id: "summer-book-writing",
    badge: "National Best Author",
    title: "BriBooks Summer Book Writing Festival & Childline 1098 Book",
    stat: "Globally Published Young Author",
    description:
      "Won the National Best Author Award and Summer Book Writing Festival 2024 honor for his acclaimed book Beyond Disability.",
    image: img("img_012"),
  },
];

export const EXAM_BADGES = [
  "INSPIRE-MANAK National Winner",
  "ISTSE International Rank 9",
  "Ramanujan Mathematics Gold",
  "AICTSD National Math",
  "Aryabhatta Math Olympiad",
  "NTSE",
  "SOF NSO / IMO / IGKO / NCO",
  "Homi Bhabha Balvaidnyanik",
  "Vidyarthi Vigyan Manthan (VVM)",
  "Edumitra / Indian Space Science Olympiad",
  "Bengaluru Innovation Campaign",
  "BriBooks National Best Author",
];

// All stage award & felicitation photographs from Slide 10 & Slide 19
export const STAGE_AWARD_PHOTOS: StageMoment[] = [
  { id: "stage-01", caption: "National Author Honor on New Delhi Stage", image: img("img_018") },
  { id: "stage-02", caption: "India Kids Premier League Season 3 Felicitation", image: img("img_017") },
  { id: "stage-03", caption: "Orange City Literature Festival 2023", image: img("img_022") },
  { id: "stage-04", caption: "Kids Fashionista National Ramp Recognition", image: img("img_025") },
  { id: "stage-05", caption: "1st Place Podium Honor in Athletics / Kids Championship", image: img("img_024") },
  { id: "stage-06", caption: "Stage Award & Certificate Ceremony", image: img("img_021") },
  { id: "stage-07", caption: "International Guest & Mentor Appreciation", image: img("img_020") },
  { id: "stage-08", caption: "School & Community Stage Felicitation", image: img("img_019") },
  { id: "stage-09", caption: "Cash Prize & Merit Cheque Felicitation", image: img("img_027") },
  { id: "stage-10", caption: "Community Temple & Civic Committee Appreciation", image: img("img_026") },
  { id: "stage-11", caption: "Police Department Official Honor", image: img("img_032") },
  { id: "stage-12", caption: "Grand Cultural Stage Trophy Presentation", image: img("img_030") },
  { id: "stage-13", caption: "TV & Talent Show Stage Recognition", image: img("img_029") },
  { id: "stage-14", caption: "Celebrity & Jury Felicitation", image: img("img_028") },
  { id: "stage-15", caption: "Exhibition & Literary Stage Trophy", image: img("img_031") },
];

// Curated catalog of all genuine certificates extracted from Slide 13 (74 unique items)
export const CERTIFICATES_GALLERY: CertificateItem[] = [
  // Olympiads & STEM
  { id: "c-134", title: "Youthisthan Foundation — Ramanujan Mathematics Challenge 2022 (Distinction)", category: "Olympiads & STEM", image: img("img_134") },
  { id: "c-133", title: "Ramanujan Mathematics Challenge 2023 — National Rank Distinction", category: "Olympiads & STEM", image: img("img_133") },
  { id: "c-127", title: "Ramanujan Challenge 2024 — National Rank 6 Achievement", category: "Olympiads & STEM", image: img("img_127") },
  { id: "c-210", title: "Indian School Talent Search Exam (ISTSE) — International Rank 9 Topper", category: "Olympiads & STEM", image: img("img_210") },
  { id: "c-136", title: "ISTSE Online Winter 2023 — International Rank 15 (Scholar & Honors)", category: "Olympiads & STEM", image: img("img_136") },
  { id: "c-135", title: "ISTSE Online Winter 2023 — International Rank 15 (Class 5)", category: "Olympiads & STEM", image: img("img_135") },
  { id: "c-137", title: "ISTSE Online Summer 2023 — International Rank 19", category: "Olympiads & STEM", image: img("img_137") },
  { id: "c-147", title: "ISTSE Online Summer 2024 — Merit Certificate", category: "Olympiads & STEM", image: img("img_147") },
  { id: "c-146", title: "AICTSD National Math Competition 2024 — Special Appreciation (90% Score)", category: "Olympiads & STEM", image: img("img_146") },
  { id: "c-139", title: "Aryabhatta Math Olympiad 2023 — Rank Certificate", category: "Olympiads & STEM", image: img("img_139") },
  { id: "c-138", title: "Aryabhatta National Math Olympiad — Rank Certificate", category: "Olympiads & STEM", image: img("img_138") },
  { id: "c-145", title: "Vidyarthi Vigyan Manthan (VVM) 2024 — Certificate of Merit", category: "Olympiads & STEM", image: img("img_145") },
  { id: "c-128", title: "Dr. Homi Bhabha Balvaidnyanik Competition — Certificate of Merit", category: "Olympiads & STEM", image: img("img_128") },
  { id: "c-141", title: "Indian Space Science Olympiad 2023 — Certificate of Excellence", category: "Olympiads & STEM", image: img("img_141") },
  { id: "c-144", title: "Indian Olympiad — Certificate of Excellence", category: "Olympiads & STEM", image: img("img_144") },
  { id: "c-148", title: "18th National Talent Search Test (NTST) — Certificate of Appreciation", category: "Olympiads & STEM", image: img("img_148") },
  { id: "c-150", title: "SOF National Science Olympiad (NSO) — Certificate of Merit", category: "Olympiads & STEM", image: img("img_150") },
  { id: "c-159", title: "SOF International Mathematics Olympiad (IMO)", category: "Olympiads & STEM", image: img("img_159") },
  { id: "c-158", title: "SOF National Science Olympiad Participation", category: "Olympiads & STEM", image: img("img_158") },
  { id: "c-157", title: "SOF International General Knowledge Olympiad (IGKO)", category: "Olympiads & STEM", image: img("img_157") },
  { id: "c-156", title: "SOF International Olympiad Certificate", category: "Olympiads & STEM", image: img("img_156") },
  { id: "c-129", title: "ASSET Talent Search — Gold Scholar", category: "Olympiads & STEM", image: img("img_129") },
  { id: "c-130", title: "ASSET Talent Search — Silver Scholar", category: "Olympiads & STEM", image: img("img_130") },
  { id: "c-132", title: "ASSET Talent Search — Certificate of Academic Excellence", category: "Olympiads & STEM", image: img("img_132") },
  { id: "c-149", title: "Educational Initiatives ASSET — Academic Excellence", category: "Olympiads & STEM", image: img("img_149") },
  { id: "c-140", title: "Bhanzu Speed Math Competition — Certificate of Achievement", category: "Olympiads & STEM", image: img("img_140") },
  { id: "c-126", title: "Bhanzu Global Math Competition — Certificate of Achievement", category: "Olympiads & STEM", image: img("img_126") },
  { id: "c-123", title: "Mechatlon '23 National Robotics & STEM Quiz", category: "Olympiads & STEM", image: img("img_123") },
  { id: "c-167", title: "Marathi Vigyan Parishad — Maths & Science Hands-On Activity Workshop 2025", category: "Olympiads & STEM", image: img("img_167") },
  { id: "c-155", title: "Smart Abacus & Mental Arithmetic Certificate", category: "Olympiads & STEM", image: img("img_155") },
  { id: "c-143", title: "National Science & Academic Merit Certificate", category: "Olympiads & STEM", image: img("img_143") },
  { id: "c-169", title: "Academic Excellence & Olympiad Merit Transcript", category: "Olympiads & STEM", image: img("img_169") },

  // Literary & Speaking
  { id: "c-108", title: "BriBooks — Globally Published Young Author Certificate", category: "Literary & Speaking", image: img("img_108") },
  { id: "c-115", title: "BYJU'S — The Poetic Brilliance Award", category: "Literary & Speaking", image: img("img_115") },
  { id: "c-114", title: "Public Speaking — Certificate of Excellence", category: "Literary & Speaking", image: img("img_114") },
  { id: "c-165", title: "Public Speaking Championship — Certificate of Excellence", category: "Literary & Speaking", image: img("img_165") },
  { id: "c-113", title: "Recite It — All India Poetry Recitation Challenge", category: "Literary & Speaking", image: img("img_113") },
  { id: "c-124", title: "Fiction Frolic — Creative Writing & Storytelling (2nd Prize)", category: "Literary & Speaking", image: img("img_124") },
  { id: "c-170", title: "National Book Review Competition — 1st Prize", category: "Literary & Speaking", image: img("img_170") },
  { id: "c-162", title: "For The Out of The World Writers — Certificate of Achievement", category: "Literary & Speaking", image: img("img_162") },
  { id: "c-117", title: "Stand-Up Comedy Competition — Certificate of Appreciation", category: "Literary & Speaking", image: img("img_117") },
  { id: "c-161", title: "Jawahar Navodaya Vidyalaya Washim — Pt. Jawaharlal Nehru Quiz (90%)", category: "Literary & Speaking", image: img("img_161") },
  { id: "c-160", title: "Jawahar Navodaya Vidyalaya Washim — National Quiz Appreciation", category: "Literary & Speaking", image: img("img_160") },
  { id: "c-163", title: "Jawahar Navodaya Vidyalaya Washim — Devi Ahilyabai Holkar Quiz", category: "Literary & Speaking", image: img("img_163") },
  { id: "c-174", title: "Official Literary & Academic Commendation Letter", category: "Literary & Speaking", image: img("img_174") },

  // Arts, Sports & Modeling
  { id: "c-101", title: "Walk In Style Season 4 — National Fashion Walk Certificate", category: "Arts, Sports & Modeling", image: img("img_101") },
  { id: "c-100", title: "RK Kid's Talent Runway — National Level Modeling Competition", category: "Arts, Sports & Modeling", image: img("img_100") },
  { id: "c-107", title: "All India Kids Premier League — 2nd Runner Up", category: "Arts, Sports & Modeling", image: img("img_107") },
  { id: "c-111", title: "Akhil Bharatiya Gandharva Mahavidyalaya Mandal, Mumbai — Tabla / Music Exam", category: "Arts, Sports & Modeling", image: img("img_111") },
  { id: "c-177", title: "Swarakunj Sangeet Mahavidyalaya, Washim — Classical Tabla Honor", category: "Arts, Sports & Modeling", image: img("img_177") },
  { id: "c-119", title: "Soundwaves — Solo Instrumental Competition (Zonal Merit)", category: "Arts, Sports & Modeling", image: img("img_119") },
  { id: "c-104", title: "Orchids Performing Arts Assessment — Excellence", category: "Arts, Sports & Modeling", image: img("img_104") },
  { id: "c-125", title: "Nagpur District Open Selection Chess Championship 2022", category: "Arts, Sports & Modeling", image: img("img_125") },
  { id: "c-103", title: "Paint From History — Visual Art Competition (1st Place)", category: "Arts, Sports & Modeling", image: img("img_103") },
  { id: "c-105", title: "Poster Making Competition — Certificate of Appreciation", category: "Arts, Sports & Modeling", image: img("img_105") },
  { id: "c-121", title: "Fairy Kids Holi Competition — Certificate of Merit", category: "Arts, Sports & Modeling", image: img("img_121") },
  { id: "c-102", title: "All India Yoga Sub-Junior Contest — Certificate of Merit", category: "Arts, Sports & Modeling", image: img("img_102") },
  { id: "c-112", title: "All India Yoga Contest — Certificate of Appreciation", category: "Arts, Sports & Modeling", image: img("img_112") },
  { id: "c-172", title: "National Youth Yoga Championship — Appreciation", category: "Arts, Sports & Modeling", image: img("img_172") },
  { id: "c-099", title: "Fit India School Sports Certificate", category: "Arts, Sports & Modeling", image: img("img_099") },
  { id: "c-118", title: "Orchids Khel Mahotsav — Sports Certificate of Appreciation", category: "Arts, Sports & Modeling", image: img("img_118") },
  { id: "c-097", title: "Annual Sports Day — Fit India Achievement", category: "Arts, Sports & Modeling", image: img("img_097") },
  { id: "c-096", title: "Fit India Athletics & Fitness Recognition", category: "Arts, Sports & Modeling", image: img("img_096") },
  { id: "c-095", title: "Fit India School Week Merit Certificate", category: "Arts, Sports & Modeling", image: img("img_095") },
  { id: "c-094", title: "Inter-School Dance & Cultural Excellence", category: "Arts, Sports & Modeling", image: img("img_094") },
  { id: "c-093", title: "Kids Fashionista Talent Certificate", category: "Arts, Sports & Modeling", image: img("img_093") },
  { id: "c-168", title: "All India Kids Talent Contest — Certificate of Merit", category: "Arts, Sports & Modeling", image: img("img_168") },
  { id: "c-173", title: "Summer Camp Creativity & Arts Participation", category: "Arts, Sports & Modeling", image: img("img_173") },
  { id: "c-171", title: "Intra-Level Robotics & Creative Design", category: "Arts, Sports & Modeling", image: img("img_171") },
  { id: "c-122", title: "Cultural Festival Appreciation Certificate", category: "Arts, Sports & Modeling", image: img("img_122") },
  { id: "c-092", title: "National Student Cultural Competition Certificate", category: "Arts, Sports & Modeling", image: img("img_092") },

  // Civic & Social Honors
  { id: "c-110", title: "District Collector Office, Washim (जिल्हाधिकारी कार्यालय वाशिम) — Sanmanpatra", category: "Civic & Social Honors", image: img("img_110") },
  { id: "c-116", title: "Washim District Police Department — Community Appreciation", category: "Civic & Social Honors", image: img("img_116") },
  { id: "c-106", title: "Social Awareness & Civic Leadership Appreciation", category: "Civic & Social Honors", image: img("img_106") },
  { id: "c-166", title: "S.R. Dalvi Foundation — Nature Conservation & Seed Ball Activity", category: "Civic & Social Honors", image: img("img_166") },
  { id: "c-176", title: "Rotary Club Civic & Youth Leadership Certificate", category: "Civic & Social Honors", image: img("img_176") },
  { id: "c-152", title: "Government of India Civic Pledge & Citizen Honor", category: "Civic & Social Honors", image: img("img_152") },
  { id: "c-154", title: "Stay At Home, Save Lives — Public Awareness Pledge", category: "Civic & Social Honors", image: img("img_154") },
  { id: "c-151", title: "Newspaper Scrapbook & Community Press Feature Collage", category: "Civic & Social Honors", image: img("img_151") },
];
