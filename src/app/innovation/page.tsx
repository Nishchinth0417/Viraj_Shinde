import type { Metadata } from "next";
import { InnovationClient } from "@/components/sections/InnovationClient";

export const metadata: Metadata = {
  title: "Innovation — New Age KANAGI & Science Exhibitions",
  description:
    "Explore New Age KANAGI, Viraj Shinde's INSPIRE-MANAK 12th Edition National Winner grain storage innovation, Patient Helping Trolley, VNIT Nagpur mentorship speech, and Space Olympiad honors.",
};

export default function InnovationPage() {
  return <InnovationClient />;
}
