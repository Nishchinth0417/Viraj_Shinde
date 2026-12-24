import type { Metadata } from "next";
import { AwardsClient } from "@/components/sections/AwardsClient";

export const metadata: Metadata = {
  title: "Awards, Olympiads & Multi-Talent Gallery",
  description:
    "Browse Viraj Shinde's 70+ certificates, ISTSE International Rank 9, Ramanujan Mathematics Gold Medals, stage award moments, modeling runway highlights, and co-curricular talents.",
};

export default function AwardsPage() {
  return <AwardsClient />;
}
