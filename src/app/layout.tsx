import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0F2744",
};

export const metadata: Metadata = {
  title: {
    default: "Viraj Shinde — Young Scientist, Author & Childline 1098 Advocate",
    template: "%s | Viraj Shinde Portfolio",
  },
  description:
    "Official portfolio of Viraj Shinde from Washim, Maharashtra — INSPIRE-MANAK 12th Edition National Winner (New Age KANAGI), author of Beyond Disability, ISTSE International Rank 9 scholar, public speaker, and Childline 1098 youth representative.",
  keywords: [
    "Viraj Shinde",
    "Beyond Disability",
    "New Age KANAGI",
    "INSPIRE-MANAK National Winner",
    "Childline 1098",
    "Washim Maharashtra",
    "Young Scientist India",
    "Viraj The Vlogger",
  ],
  openGraph: {
    title: "Viraj Shinde — Young Scientist, Author & Childline 1098 Advocate",
    description:
      "INSPIRE-MANAK National Winner out of 11,47,343 nominees, author of Beyond Disability, ISTSE International Rank 9, and Childline 1098 youth counselor.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,600;0,700;0,800;1,600;1,700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
        />
      </head>
      <body className="min-h-screen flex flex-col overflow-x-hidden bg-[#FDFBF7] text-[#0F2744] selection:bg-amber-200 selection:text-[#0F2744]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-lg focus:bg-[#0F2744] focus:px-4 focus:py-2 focus:text-white focus:shadow-lg"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
