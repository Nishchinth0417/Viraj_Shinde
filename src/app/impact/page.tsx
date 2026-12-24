import type { Metadata } from "next";
import { ImpactClient } from "@/components/sections/ImpactClient";

export const metadata: Metadata = {
  title: "Social Impact, Childline 1098 & Civic Recognition",
  description:
    "Explore Viraj Shinde's Childline 1098 school camps, village outreach, Baal Gruha counseling, online mentorship, and recognition from IAS officers, judges, police, and community leaders.",
};

export default function ImpactPage() {
  return <ImpactClient />;
}
