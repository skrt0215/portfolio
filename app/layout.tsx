import type { Metadata } from "next";
import { IBM_Plex_Sans, JetBrains_Mono } from "next/font/google";
import { profile } from "@/lib/content";
import "./globals.css";

const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

const title = "Steven Kurt | Software Engineer · Test Automation · Full-Stack";
const description = `${profile.tagline} Junior Developer at ${profile.currentRole.company}, based in ${profile.location}.`;

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title,
  description,
  keywords: [
    "Steven Kurt",
    "Software Engineer",
    "SDET",
    "Test Automation",
    "Playwright",
    "Cucumber",
    "TypeScript",
    "Full-Stack Developer",
    "FastAPI",
    "PostgreSQL",
    "React",
    "Next.js",
    "Python",
    "Charlotte NC",
  ],
  authors: [{ name: profile.name, url: profile.siteUrl }],
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title,
    description,
    url: profile.siteUrl,
    siteName: profile.name,
    type: "website",
  },
  twitter: {
    card: "summary",
    title,
    description,
  },
};

const REVEAL_FALLBACK =
  "(function(d){d.classList.add('js');setTimeout(function(){if(!d.classList.contains('anime-ready'))d.classList.remove('js')},4000)})(document.documentElement)";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plexSans.variable} ${jetbrainsMono.variable}`} suppressHydrationWarning>
      <head>
        {/* Marks JS as available before first paint so animated elements can start hidden without a flash.
            Safety net: if the app hasn't started its animations within 4s (slow network, failed chunk,
            hydration error), drop the class so all content is shown rather than left invisible. */}
        <script dangerouslySetInnerHTML={{ __html: REVEAL_FALLBACK }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
