import { img } from "./imageMap";

export interface KanagiFeature {
  id: string;
  title: string;
  description: string;
  category: "Preservation" | "Safety" | "Engineering";
}

export const INNOVATION_DATA = {
  projectName: "New Age KANAGI",
  officialTitle: "Kanagi: A Grain Protective Care Unit",
  subtitle: "A Protective Chemical-Free Grain & Seed Storage Container",
  awardTitle: "INSPIRE-MANAK 12th Edition — National Winner (India's Top 60)",
  venue: "Bharat Mandapam, New Delhi",
  awardDate: "12th October 2026",
  totalNominations: "11,47,343",
  topRankLabel: "Top 60 Innovations in India",
  soleDistinction:
    "Recognized as the sole orthopedic specially-abled child scientist in India to earn a place in the prestigious National Top 60 at Bharat Mandapam.",
  inspirationNote:
    "Drawing inspiration from Punyashlok Ahilyadevi Holkar's farmer-welfare ideals and traditional rural Kanagi storage, Viraj designed a toxin-free (विषमुक्त) grain protection system so farmers can preserve harvests without harmful chemical fumigants.",
  mentorTribute: {
    mentorName: "Principal Vijay Bhad",
    award: "State Teacher Awardee",
    school: "The World School, Washim",
    note: "Celebrated in Washim's educational community (UBN Live, Dec 9, 2026) for an exemplary Guru–Shishya partnership guiding Viraj from district science fairs to the national stage at Bharat Mandapam.",
  },
  proudQuote: {
    marathi: "विराज, प्राउड ऑफ यू!",
    english: "Viraj, Proud of You!",
    context: "Statewide acclaim highlighted in Tarun Bharat (Oct 21, 2026) celebrating Viraj's Top 60 national triumph.",
  },
  japanVisitNote:
    "Selected for the prestigious Japan Science Visit organized by the National Innovation Foundation (NIF), India.",
  felicitationText:
    "Felicitated by Dr. Jitendra Singh, Union Minister of State (Independent Charge), Ministry of Science & Technology, Government of India, at Bharat Mandapam, New Delhi.",
  programOverview:
    "INSPIRE-MANAK is a flagship innovation program of the Government of India, under the Department of Science and Technology (DST) and National Innovation Foundation (NIF), promoting scientific creativity and practical innovation among school students nationwide.",
  story:
    "Out of 11,47,343 student nominations from across India, 13-year-old Viraj Sandip Shinde earned a coveted spot among India's Top 60 National Winners at the 12th Edition of INSPIRE-MANAK held at Bharat Mandapam, New Delhi. Blending traditional rural grain storage (Kanagi) with modern UV sterilization, controlled moisture-removal heating, and natural neem-rod rotation, his invention solves real post-harvest spoilage for farmers without toxic chemicals.",
  mediaLinks: [
    {
      label: "Watch TV9 Marathi Broadcast",
      url: "https://www.youtube.com/watch?v=M7pJ2KshuLc",
      outlet: "TV9 Marathi",
    },
    {
      label: "Watch Vatsgulma Live Report",
      url: "https://www.youtube.com/watch?v=Om6h2vx79eI",
      outlet: "Vatsgulma Live",
    },
    {
      label: "Read Tarun Bharat Feature",
      url: "https://www.tarunbharat.net/Encyc/2026/10/21/viraj-shinde-inspire-manak-innovation.html",
      outlet: "Tarun Bharat",
    },
    {
      label: "Watch The Hitavada Video",
      url: "https://www.facebook.com/hitavada/videos/13-year-old-viraj-shinde-from-washim-maharashtra-has-earned-national-recognition/1367689076429345/",
      outlet: "The Hitavada",
    },
  ],
  images: {
    grainBg: img("img_066"),
    prototypeCutout: img("img_077"),
    blazerPortrait: img("img_109"),
    nationalBooth: img("img_088"),
    ministerFelicitation: img("img_098"),
    speakerCutout: img("img_120"),
    districtModel: img("img_192"),
    districtTrophy: img("img_195"),
  },
  keyFunctions: [
    {
      id: "steel",
      title: "Rust-Free Steel Storage",
      description:
        "Durable rust-resistant steel chamber engineered for multi-year rural and household longevity.",
      category: "Engineering",
    },
    {
      id: "uv",
      title: "Natural UV Light Sterilization",
      description:
        "Built-in ultraviolet light sterilizes stored grains cleanly without leaving chemical residues.",
      category: "Preservation",
    },
    {
      id: "heating",
      title: "Moisture-Removing Heating Rod",
      description:
        "Controlled heating rod eliminates dampness and humidity that trigger fungal growth and rot.",
      category: "Preservation",
    },
    {
      id: "pest-control",
      title: "Chemical-Free UV + Heat Pest Control",
      description:
        "Combined UV and thermal cycle neutralizes insects and larvae without toxic fumigants.",
      category: "Preservation",
    },
    {
      id: "seeds",
      title: "Next-Season Seed Preservation",
      description:
        "Protects seed viability so farming families can safely preserve quality seeds for the next sowing cycle.",
      category: "Preservation",
    },
    {
      id: "savings",
      title: "Prevents Spoilage & Saves Money",
      description:
        "Reduces post-harvest grain loss for farmers and households, directly improving food security.",
      category: "Preservation",
    },
    {
      id: "child-lock",
      title: "Child-Safe Lock & UV Indicator",
      description:
        "Safety-interlock lid and clear UV indicator protect children and operators during sterilization.",
      category: "Safety",
    },
    {
      id: "wheels",
      title: "Elevated Mobility Wheels",
      description:
        "Base wheels keep the container off damp floors while blocking rats, ants, and ground moisture.",
      category: "Engineering",
    },
    {
      id: "led",
      title: "LED ON/OFF Status Display",
      description:
        "Clear visual LED indicators show active heating and sterilization cycles at a glance.",
      category: "Safety",
    },
    {
      id: "neem",
      title: "Rotating Neem-Rod Protection",
      description:
        "Manual top crank rotates an internal neem rod to evenly distribute natural antimicrobial protection.",
      category: "Engineering",
    },
  ] as KanagiFeature[],
  nifQuote: {
    hindi: "विराज दिव्यांग नहीं है, दिव्यांग तो समाज की सोच है।",
    english: "Viraj is not disabled; it is society's mindset that is disabled.",
    author: "Dr. Shivani Singh",
    designation: "Scientist, National Innovation Foundation (NIF), India",
  },
  exhibitionsAndTalks: [
    {
      title: "12th National INSPIRE-MANAK Exhibition (Top 60 Winner)",
      location: "Bharat Mandapam, New Delhi · DST & NIF, Govt. of India",
      description:
        "Presented Kanagi: A Grain Protective Care Unit at Bharat Mandapam, placed in India's Top 60 out of 11,47,343 nominees, and was felicitated by Union Minister Dr. Jitendra Singh.",
      image: img("img_098"),
      tag: "Top 60 National Winner",
    },
    {
      title: "Patient Helping Trolley Innovation",
      location: "District-Level Science Exhibition, Washim",
      description:
        "Viraj explaining his innovative Patient Helping Trolley prototype to science judges and education dignitaries at the Washim district-level exhibition.",
      image: img("img_164"),
      tag: "Healthcare Prototype",
    },
    {
      title: "Mentorship Program Speaker at VNIT Nagpur",
      location: "Visvesvaraya National Institute of Technology (VNIT), Nagpur",
      description:
        "Addressed students, mentors, and scientists as a young public speaker and innovator at the VNIT Nagpur mentorship program.",
      image: img("img_142"),
      tag: "Public Speaking",
    },
    {
      title: "53rd State-Level Science Exhibition",
      location: "Nagpur, Maharashtra",
      description:
        "Represented Washim at the 53rd State-Level Science Exhibition in Nagpur, demonstrating hands-on scientific models to visiting evaluators.",
      image: img("img_131"),
      tag: "State Exhibition",
    },
    {
      title: "INSPIRE Award District-to-State Selection",
      location: "Yavatmal, Washim & Buldhana 3-District Showcase",
      description:
        "Selected among the top 11 child scientists from over 100+ projects across Buldhana, Yavatmal, and Washim districts for the State-level Inspire Award.",
      image: img("img_194"),
      tag: "State Selection",
    },
    {
      title: "INSPIRE Award State-Level Prototype & Honors",
      location: "Lakhpur, Bhandara & Washim",
      description:
        "Awarded certificate and trophy for the grain-storage model engineered to help farmers preserve harvests safely.",
      image: img("img_195"),
      tag: "Award & Trophy",
    },
    {
      title: "Indian Space Science Olympiad 2024",
      location: "J.N. Tata Auditorium, IISc Bengaluru",
      description:
        "Recognized at the prestigious Indian Space Science Olympiad 2024 hosted at the Indian Institute of Science (IISc), Bengaluru (Junior Category, The World School, Washim).",
      image: img("img_222"),
      tag: "Space Olympiad",
    },
    {
      title: "Indian Space Science Olympiad 2023",
      location: "National Science Platform",
      description:
        "Felicitated for outstanding space-science aptitude at the Indian Space Science Olympiad 2023.",
      image: img("img_223"),
      tag: "Space Olympiad",
    },
    {
      title: "School Principal & District Science Felicitation",
      location: "The World School, Washim",
      description:
        "Honored by school leadership and science exhibition organizers for advancing from district to state and national levels.",
      image: img("img_204"),
      tag: "Academic Honor",
    },
    {
      title: "District Science Selection Appreciation",
      location: "Washim Science Exhibition",
      description:
        "Received formal appreciation on stage for qualifying for the district-level science exhibition.",
      image: img("img_216"),
      tag: "District Honor",
    },
    {
      title: "53rd State-Level Science Exhibition Felicitation",
      location: "Washim District Science Council",
      description:
        "Congratulated by mentors and educators upon selection for the 53rd State-Level Science Exhibition.",
      image: img("img_214"),
      tag: "State Honor",
    },
    {
      title: "Hands-On Environmental & Science Models",
      location: "Homi Bhabha & NTSE Preparation",
      description:
        "Combining academic excellence in Homi Bhabha and NTSE with tactile model-making that turns classroom theory into social impact.",
      image: img("img_086"),
      tag: "Model Building",
    },
  ],
};
