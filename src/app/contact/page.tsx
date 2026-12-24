import type { Metadata } from "next";
import { ContactClient } from "@/components/sections/ContactClient";

export const metadata: Metadata = {
  title: "Contact & Speaking Invitations",
  description:
    "Connect with Viraj Shinde and his team in Washim, Maharashtra for Childline 1098 school camps, motivational speeches, science showcases, and Beyond Disability book inquiries.",
};

export default function ContactPage() {
  return <ContactClient />;
}
