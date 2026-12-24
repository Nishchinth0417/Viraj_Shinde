import { img } from "./imageMap";

export interface RecognitionItem {
  name: string;
  role: string;
  category: "Administration & Police" | "Judiciary & Health" | "Education" | "Public Leaders" | "Social Work";
  note: string;
  image: string;
}

export interface CommunityAlly {
  role: string;
  description: string;
  image: string;
}

export const RECOGNITION_DATA = {
  heading: "Recognition from Architects of Community Progress",
  subheading:
    "Viraj's mission for child rights, disability inclusion, and Childline 1098 awareness has earned heartfelt appreciation from IAS officers, judges, senior police leadership, doctors, educators, elected representatives, and everyday community members.",
  officials: [
    {
      name: "Hon'ble Smt. Buveneswari S. (I.A.S.)",
      role: "District Collector & Magistrate, Washim",
      category: "Administration & Police",
      note: "Appreciated and awarded Viraj for his outstanding contribution through his book Beyond Disability for specially-abled children.",
      image: img("img_236"),
    },
    {
      name: "District Collector, Washim",
      role: "Office of the Collector, Washim District",
      category: "Administration & Police",
      note: "Personally appreciated Viraj at the Collectorate for authoring his heartfelt awareness book Beyond Disability.",
      image: img("img_221"),
    },
    {
      name: "Commissioner of Police, Nagpur",
      role: "Nagpur City Police",
      category: "Administration & Police",
      note: "Blessed Viraj for actively educating students and citizens about Childline 1098 and child protection.",
      image: img("img_240"),
    },
    {
      name: "SP Anup Tare",
      role: "Superintendent of Police, Washim Police",
      category: "Administration & Police",
      note: "Applauded Viraj's tireless social initiatives, child safety outreach, and inspiring academic progress.",
      image: img("img_241"),
    },
    {
      name: "Respected Judge Shinde",
      role: "District Court",
      category: "Judiciary & Health",
      note: "Appreciated Viraj Shinde's dedicated efforts for the dignity and rights of specially-abled children.",
      image: img("img_243"),
    },
    {
      name: "Hon'ble Sorekar Ma'am",
      role: "Judicial Magistrate First Class (JMFC)",
      category: "Judiciary & Health",
      note: "Congratulated Viraj Shinde for his sincere hard work and fearless advocacy for child welfare.",
      image: img("img_244"),
    },
    {
      name: "Dr. Anil Kawarkhe",
      role: "Civil Surgeon, District Hospital, Washim",
      category: "Judiciary & Health",
      note: "Appreciated Viraj for his inspiring work in child welfare, disability awareness, and public health outreach.",
      image: img("img_238"),
    },
    {
      name: "Respected Akash Ahale Sir",
      role: "Education Officer, Zilla Parishad Washim",
      category: "Education",
      note: "Blessed Viraj for his impactful social work, writing, and school counseling sessions across Washim district.",
      image: img("img_246"),
    },
    {
      name: "Respected G.S. Bajad Sir",
      role: "Block Education Officer, Education Department, Washim",
      category: "Education",
      note: "Blessed Viraj for his inspiring service in motivating students and promoting inclusive education.",
      image: img("img_247"),
    },
    {
      name: "Primary Education Officer, Washim",
      role: "Zilla Parishad Education Department, Washim",
      category: "Education",
      note: "Appreciated Viraj for his remarkable commitment in authoring Beyond Disability and spreading Childline awareness.",
      image: img("img_205"),
    },
    {
      name: "MLA Bhavana Gawali",
      role: "Public Representative (Yavatmal–Washim)",
      category: "Public Leaders",
      note: "Praised Viraj for his tireless social work and heartfelt dedication to specially-abled children.",
      image: img("img_295"),
    },
    {
      name: "MLA Shyam Ramcharan Khode",
      role: "Member of Legislative Assembly (Washim)",
      category: "Public Leaders",
      note: "Congratulated Viraj for his exceptional service to society across both rural and urban schools.",
      image: img("img_293"),
    },
    {
      name: "Respected Women's Leader, Washim",
      role: "Public Leader, Washim",
      category: "Public Leaders",
      note: "Commended Viraj Shinde's passion and compassion toward children with disabilities.",
      image: img("img_294"),
    },
    {
      name: "Childline Center, CSMT Mumbai",
      role: "Childline 1098 Hub, Mumbai",
      category: "Social Work",
      note: "Visited and collaborated with Childline workers at CSMT Mumbai to amplify child rescue and protection outreach.",
      image: img("img_235"),
    },
    {
      name: "Child Welfare Committee & JJB Legal Aid",
      role: "Women & Child Development Dept., Washim",
      category: "Social Work",
      note: "Engaged with Washim Child Welfare Committee (Bal Kalyan Samiti) and Juvenile Justice Board Legal Aid Clinic.",
      image: img("img_231"),
    },
    {
      name: "JJB Legal Aid Clinic, Washim",
      role: "Child Rights & Legal Support",
      category: "Social Work",
      note: "Presented Beyond Disability at the Juvenile Justice Board Legal Aid Clinic to support vulnerable children.",
      image: img("img_230"),
    },
    {
      name: "Social Workers & NGOs",
      role: "Community Welfare Gatherings",
      category: "Social Work",
      note: "Honored by community leaders, grassroots NGOs, and civic groups for spreading empathy and child safety.",
      image: img("img_232"),
    },
    {
      name: "Civic & Cultural Appreciation",
      role: "Washim Community Felicitation",
      category: "Social Work",
      note: "Felicitated with traditional honors for inspiring young citizens and advocating for child dignity.",
      image: img("img_233"),
    },
  ] as RecognitionItem[],
  communityAllies: [
    {
      role: "Music Teacher",
      description: "Sharing Beyond Disability and Childline awareness with arts & music mentors.",
      image: img("img_003"),
    },
    {
      role: "Prosthetic Expert (OrthoLimb)",
      description: "Connecting with prosthetics & orthotics specialists to promote accessible mobility care.",
      image: img("img_005"),
    },
    {
      role: "Gym Equipment Seller",
      description: "Spreading inclusive fitness and awareness among local entrepreneurs.",
      image: img("img_004"),
    },
    {
      role: "General Shopkeeper",
      description: "Reaching neighborhood shopkeepers so everyday spaces become safe spaces for children.",
      image: img("img_006"),
    },
    {
      role: "Social Worker",
      description: "Partnering with local social workers to extend guidance to families in need.",
      image: img("img_297"),
    },
    {
      role: "Chess Teacher",
      description: "Championing inclusive mind sports and mentorship alongside chess educators.",
      image: img("img_007"),
    },
  ] as CommunityAlly[],
};
