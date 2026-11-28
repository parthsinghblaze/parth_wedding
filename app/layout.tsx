import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  title: "Parth & Muskan — Shubh Vivah | 11 December 2026",
  description:
    "Together with their families, Chir. Kumar Parth Singh & Ayushmati Muskan Singh cordially invite you to celebrate their Shubh Vivah on Friday, 11 December 2026 in Varanasi.",
  openGraph: {
    type: "website",
    title: "Parth & Muskan — Shubh Vivah | 11 December 2026",
    description:
      "You are cordially invited to grace the auspicious wedding celebrations of Parth & Muskan in Varanasi (6–12 December 2026).",
    images: [
      {
        url: "/assets/og-preview.jpg?v=2",
        width: 1200,
        height: 675,
        alt: "Parth & Muskan Wedding Invitation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Parth & Muskan — Shubh Vivah",
    description: "11 December 2026 • Varanasi. Tap to open your royal wedding invitation.",
    images: ["/assets/og-preview.jpg?v=2"],
  },
};

export const viewport: Viewport = {
  themeColor: "#6B1E2B",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600;700&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=Dancing+Script:wght@400;500;600;700&family=Lora:ital,wght@0,400;0,500;0,600;1,400&family=Noto+Serif+Devanagari:wght@400;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col">
        {children}
        <Script
          src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js"
          strategy="afterInteractive"
        />
        <Script
          src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/ScrollTrigger.min.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
