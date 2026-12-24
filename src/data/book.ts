import { img } from "./imageMap";

export interface DoctorEndorsement {
  name: string;
  specialty: string;
  city: string;
  image: string;
}

export const BOOK_DATA = {
  title: "Beyond Disability",
  author: "Viraj Shinde",
  publisher: "BriBooks",
  awardBadge: "National Best Author Award — Social Awareness Book on Childline 1098",
  buyUrl: "https://www.bribooks.com/bookstore/beyond-disablity",
  coverImage: img("img_055"),
  backCoverComposite: img("img_296"),
  whyReadGraphic: img("img_044"),
  qrImage: "/images/bribooks-qr.png",
  upcomingBookNote:
    "Alongside Beyond Disability, Viraj writes original stories and poems pouring emotion and imagination into every line — his next poetry collection is currently on the way.",
  whyToRead: [
    "Spread awareness about Childline 1098 for children in need.",
    "Understand the real-world challenges of differently-abled children better.",
    "Build genuine empathy for their unique lived experiences.",
    "Promote inclusivity and acceptance across schools and society.",
    "Encourage concrete action for meaningful social change.",
    "Gain honest insights to transform narrow societal perspectives.",
    "Inspire community support for vulnerable children's protection.",
    "Support children's rights through an authentic young voice.",
  ],
  coreThemes: [
    "Highlights challenges faced by children with disabilities in society and schools.",
    "Exposes cases of child abuse and neglect that often go unreported.",
    "Raises awareness about gaps in medical, educational, and social support.",
    "Promotes full inclusion of disabled children into mainstream classrooms and communities.",
    "Guides children step-by-step on reporting injustice through Childline 1098.",
    "Motivates young readers to overcome obstacles and aim for excellence.",
    "Encourages parents, teachers, and citizens to adopt an inclusive mindset.",
    "Advises parents to avoid superstition and seek timely medical care.",
    "Instills values of justice, empathy, and civic awareness among young readers.",
    "Shares practical tips on using digital learning tools for competitive exams.",
  ],
  medicalEndorsementHeadline:
    "Recognized by leading doctors across Maharashtra, Viraj's work is viewed as a breakthrough in child advocacy — with Beyond Disability recommended by medical specialists.",
  doctors: [
    {
      name: "Dr. Ashok Johari",
      specialty: "Orthopedic Surgeon",
      city: "Mumbai",
      image: img("img_289"),
    },
    {
      name: "Dr. Rajeev Redkar",
      specialty: "Pediatric Surgeon",
      city: "Mumbai",
      image: img("img_285"),
    },
    {
      name: "Dr. Usha Johari",
      specialty: "Ophthalmologist",
      city: "Mumbai",
      image: img("img_287"),
    },
    {
      name: "Dr. Parag Raut & Dr. Snehal Raut",
      specialty: "Orthopedist & Pediatrician",
      city: "Maharashtra",
      image: img("img_290"),
    },
    {
      name: "Dr. Vasanti Raut",
      specialty: "General Practitioner",
      city: "Nagpur",
      image: img("img_286"),
    },
    {
      name: "Dr. Girish Rathi",
      specialty: "Dentist & Orthodontist",
      city: "Akola",
      image: img("img_291"),
    },
    {
      name: "Dr. Anand Kandoi",
      specialty: "Physician",
      city: "Washim",
      image: img("img_292"),
    },
    {
      name: "Dr. Nitin Bakal",
      specialty: "General Physician",
      city: "Washim",
      image: img("img_288"),
    },
  ] as DoctorEndorsement[],
};
