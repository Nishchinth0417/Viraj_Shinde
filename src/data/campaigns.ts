import { img } from "./imageMap";

export type CampaignCategory =
  | "All"
  | "Schools"
  | "Villages & Families"
  | "Shelter Homes & Counseling"
  | "Online & Mentorship"
  | "Cultural & Civic";

export interface CampaignStory {
  id: string;
  title: string;
  subtitleHindi?: string;
  location: string;
  category: Exclude<CampaignCategory, "All">;
  summary: string;
  image: string;
  extraImages?: string[];
  highlightMetric?: string;
}

export const CHILDLINE_1098_INFO = {
  helplineNumber: "1098",
  headline: "Someone who cares is a phone call away. Dial 1098.",
  badgeImage: img("img_254"),
  description:
    "CHILDLINE 1098 is India's national 24-hour, free, emergency phone outreach service for children in need of care and protection — supported by the Union Ministry of Women and Child Development in partnership with State Governments, NGOs, Allied Systems, and Community Volunteers.",
  whenToCall: [
    "When you see a child who is ill and alone.",
    "When you see a child in need of safe shelter.",
    "When you see a child abandoned or lost.",
    "When you see a child being beaten, neglected, or abused.",
    "When you see a working child being denied fair wages or subjected to child labor.",
    "When you see a child being bullied on the streets or at school.",
    "If you want to volunteer your services to CHILDLINE.",
  ],
};

export const CAMPAIGNS_DATA: CampaignStory[] = [
  {
    id: "shivaji-high-school",
    title: "Mega Awareness Campaign at Shivaji High School",
    location: "Shivaji High School, Washim",
    category: "Schools",
    highlightMetric: "1,000+ Students (Classes 5–8)",
    summary:
      "Reached over 1,000 students from Classes 5 to 8 with Childline 1098 awareness videos, an interactive Q&A, and guidance on creativity, book writing, and public speaking to spread vital knowledge on child rights and protection.",
    image: img("img_185"),
    extraImages: [img("img_189"), img("img_191")],
  },
  {
    id: "world-school-washim",
    title: "Child Safety & Inclusion Camp at The World School",
    location: "The World School, Washim",
    category: "Schools",
    highlightMetric: "School-Wide Assembly",
    summary:
      "Conducted an awareness camp educating students on Childline 1098, personal safety, and how to treat specially-abled classmates with empathy, dignity, and respect.",
    image: img("img_259"),
    extraImages: [img("img_258")],
  },
  {
    id: "baal-gruha-samupadeshan",
    title: "Baal Gruha Samupadeshan",
    subtitleHindi: "बालगृह समुपदेशन",
    location: "Washim & Akola Children's Homes",
    category: "Shelter Homes & Counseling",
    summary:
      "Conducted dedicated counseling and awareness sessions for children in shelter homes—including children with special needs—focusing on emotional support, rights, inclusion, and Childline 1098 protection.",
    image: img("img_262"),
    extraImages: [img("img_270")],
  },
  {
    id: "village-childline-campaign",
    title: "Multi-Village Childline 1098 Outreach",
    location: "Dhanaj Bk, Nagalwadi, Meha, Kajana & Bhiwari",
    category: "Villages & Families",
    highlightMetric: "5+ Villages Covered",
    summary:
      "Conducted Childline 1098 campaigns across rural tuition classes and community classrooms at the village level to build grassroots awareness of child safety and local help systems.",
    image: img("img_261"),
    extraImages: [img("img_260"), img("img_251"), img("img_248")],
  },
  {
    id: "pusad-school-gathering",
    title: "Parents & Students Guidance Gathering",
    location: "Pusad School, Yavatmal District",
    category: "Schools",
    summary:
      "Addressed both parents and students during a special school gathering in Pusad, emphasizing supportive parenting, child rights, and inclusive schooling.",
    image: img("img_266"),
  },
  {
    id: "balika-gruha",
    title: "Balika Gruha Empowerment & Safety Session",
    location: "Balika Gruha (Girls' Shelter Home)",
    category: "Shelter Homes & Counseling",
    summary:
      "Guided young girls on Childline 1098 safety tools, self-confidence, and supportive peer networks for specially-abled girls.",
    image: img("img_269"),
  },
  {
    id: "navodaya-mentorship",
    title: "Mentoring a Navodaya Vidyalaya Scholar",
    location: "Washim District",
    category: "Online & Mentorship",
    highlightMetric: "JNV Selection Success",
    summary:
      "Personally guided and celebrated a bright young girl—daughter of a specially-abled parent—who earned selection into Jawahar Navodaya Vidyalaya.",
    image: img("img_268"),
  },
  {
    id: "home-to-home-village",
    title: "Home-to-Home Village Awareness Drive",
    location: "Rural Washim",
    category: "Villages & Families",
    summary:
      "Visited rural households door-to-door to share Beyond Disability, explain child safety rights, and connect families directly with educational guidance.",
    image: img("img_265"),
  },
  {
    id: "disability-schemes-counseling",
    title: "Counseling on Disability Cards, Schemes & Healthcare",
    location: "Washim & Surrounding Villages",
    category: "Shelter Homes & Counseling",
    summary:
      "Counseled disabled children and their parents on accessing government welfare schemes, official UDID/disability cards, timely medical support, and Childline 1098 channels.",
    image: img("img_263"),
    extraImages: [img("img_264")],
  },
  {
    id: "bal-gruha-akola",
    title: "Book Donation & Inspiration Visit to Bal Gruha",
    location: "Bal Gruha, Akola",
    category: "Shelter Homes & Counseling",
    summary:
      "Visited Bal Gruha in Akola to interact with children, counsel them on their rights, and donate books to spark reading, learning, and personal growth.",
    image: img("img_270"),
  },
  {
    id: "online-guidance-sessions",
    title: "Online Counseling & Competitive Exam Guidance",
    location: "Remote & Rural Students Across India",
    category: "Online & Mentorship",
    highlightMetric: "Pan-India Online Reach",
    summary:
      "Conducts live online counseling sessions for children in remote areas—spreading Childline 1098 awareness and mentoring specially-abled students preparing for competitions and book writing.",
    image: img("img_272"),
    extraImages: [img("img_271"), img("img_184"), img("img_179"), img("img_180")],
  },
  {
    id: "how-to-write-book",
    title: "Young Authors Workshop: How to Write a Book",
    location: "Independent Student Camps & Online",
    category: "Online & Mentorship",
    summary:
      "Independently conducts creative writing workshops guiding young students step-by-step on authoring their own books, personally appreciating and encouraging emerging young writers.",
    image: img("img_179"),
    extraImages: [img("img_180")],
  },
  {
    id: "swarakunj-sangeet-vidyalaya",
    title: "Ashadhi Ekadashi Childline Session at Swarakunj Sangeet Vidyalaya",
    location: "Swarakunj Sangeet Vidyalaya, Washim",
    category: "Cultural & Civic",
    summary:
      "On the auspicious occasion of Ashadhi Ekadashi, Viraj conducted a Childline 1098 session motivating music students to use focus, art, and compassion to help children in need.",
    image: img("img_187"),
    extraImages: [img("img_188")],
  },
  {
    id: "rural-urban-school-tour",
    title: "District, Rural & Urban School Campaign Tour",
    location: "Tamsi, Podar, Vidyalaya & Washim District Schools",
    category: "Schools",
    summary:
      "Across district, rural, and urban schools—including Shri Vitthal Vidyalaya Tamsi and Podar International School—Viraj inspires students and educators to build kinder, more inclusive classrooms.",
    image: img("img_275"),
    extraImages: [
      img("img_282"),
      img("img_279"),
      img("img_281"),
      img("img_276"),
      img("img_283"),
      img("img_280"),
      img("img_284"),
      img("img_278"),
    ],
  },
  {
    id: "rashtriya-tambaku-niyantran",
    title: "Rashtriya Tambaku Niyantran (Anti-Tobacco) Campaign",
    location: "District Hospital, Washim · Govt. of Maharashtra Program",
    category: "Cultural & Civic",
    summary:
      "During the National Tobacco Control Program (राष्ट्रीय तंबाखू नियंत्रण कार्यक्रम), Viraj performed an impactful skit and recited an original poem raising youth awareness against gutkha and tobacco.",
    image: img("img_212"),
  },
  {
    id: "shivaji-jayanti-speech",
    title: "Shivaji Jayanti Keynote on Child Justice & Courage",
    location: "Sarvajanik Shivaji Jayanti Mahotsav, Washim",
    category: "Cultural & Civic",
    highlightMetric: "Trophy Winner",
    summary:
      "Won a trophy for his heartwarming Shivaji Jayanti speech urging communities to honor Chhatrapati Shivaji Maharaj's values of justice and courage by protecting every child's right to safety.",
    image: img("img_224"),
    extraImages: [img("img_213"), img("img_215")],
  },
];

export const COMMUNITY_QUOTE = {
  text: "True awareness goes beyond school boundaries — when a student like Viraj returns not as a classmate, but as a changemaker, it becomes a moment of growth for the entire community.",
};
