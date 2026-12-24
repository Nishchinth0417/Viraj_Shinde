import type { Metadata } from "next";
import { PressClient } from "@/components/sections/PressClient";

export const metadata: Metadata = {
  title: "Press Room & Media Coverage",
  description:
    "Read newspaper articles, television broadcasts, and online media features about Viraj Shinde — with English translations and zoomable high-resolution scans.",
};

export default function PressPage() {
  return <PressClient />;
}
