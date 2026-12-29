import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jbmono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jbmono",
  display: "swap",
});

const baseUrl = (process.env.NEXT_PUBLIC_BASE_URL || "https://utsabsinha.com").replace(/\/+$/, "");

export const viewport: Viewport = {
  themeColor: "#07080A",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: "UTSAB.OS — Utsab Sinha | AI/ML Engineer & Latent Space Command Deck",
  description:
    "Interactive 3D Latent Space Command Deck & Classic Portfolio of Utsab Sinha — AI/ML Engineer, Full-Stack Developer, and CS Undergraduate (CGPA 8.29/10) building NLP, computer vision, and predictive ML systems.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "UTSAB.OS — Utsab Sinha | AI/ML Engineer",
    description:
      "Explore projects, ML pipelines, computer vision demos, and experience inside a 3D semantic command terminal or editorial GUI.",
    type: "website",
    url: baseUrl,
    siteName: "UTSAB.OS — Utsab Sinha",
  },
  twitter: {
    card: "summary_large_image",
    title: "UTSAB.OS — Utsab Sinha | AI/ML Engineer",
    description:
      "3D Latent Space Command Deck & Classic Portfolio of Utsab Sinha.",
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-theme="amber"
      className={`${inter.variable} ${jbmono.variable} dark`}
      suppressHydrationWarning
    >
      <body className="bg-app text-[var(--ink)] antialiased">
        {children}
      </body>
    </html>
  );
}
