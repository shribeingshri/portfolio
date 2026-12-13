import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { PROFILE } from "@/data/profile";
import { LiquidProvider } from "@/components/motion/LiquidContext";
import { SmoothScrollProvider } from "@/components/motion/SmoothScrollProvider";
import { LiquidCanvas } from "@/components/liquid/LiquidCanvas";
import { LiquidCursor } from "@/components/liquid/LiquidCursor";
import { LiquidTransitionOverlay } from "@/components/liquid/LiquidTransitionOverlay";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://shriram-vs.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${PROFILE.name} — ${PROFILE.role}`,
    template: `%s | ${PROFILE.name}`,
  },
  description: PROFILE.subline,
  keywords: [
    "Shriram VS",
    "Full-Stack Developer",
    "AI Systems Engineer",
    "Bengaluru",
    "Next.js",
    "TypeScript",
    "FastAPI",
    "PyTorch",
    "CMRIT",
    "Gardenia 2K26 Winner",
  ],
  authors: [{ name: PROFILE.name, url: PROFILE.github }],
  creator: PROFILE.name,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: `${PROFILE.name} Portfolio`,
    title: `${PROFILE.name} — ${PROFILE.headline}`,
    description: PROFILE.subline,
    images: [
      {
        url: "/images/og-cover.png",
        width: 1200,
        height: 630,
        alt: `${PROFILE.name} — ${PROFILE.headline}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.name} — ${PROFILE.headline}`,
    description: PROFILE.subline,
    images: ["/images/og-cover.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

// FOUC-prevention inline script following Modern Web Guidance dark-mode-toggle
const COLOR_SCHEME_INIT_SCRIPT = `
(function(){
  try {
    var stored = localStorage.getItem("color-scheme");
    var meta = document.querySelector('meta[name="color-scheme"]');
    if (meta && (stored === "light" || stored === "dark")) {
      meta.content = stored;
      document.documentElement.setAttribute("data-theme", stored);
    }
  } catch (e) {}
})();
`;

const PERSON_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: PROFILE.name,
  jobTitle: PROFILE.role,
  email: `mailto:${PROFILE.email}`,
  telephone: PROFILE.phone,
  url: SITE_URL,
  image: `${SITE_URL}${PROFILE.avatar}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Bengaluru",
    addressRegion: "Karnataka",
    addressCountry: "IN",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "CMR Institute of Technology, Bengaluru",
  },
  sameAs: [PROFILE.github, PROFILE.linkedin],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <meta name="color-scheme" content="light dark" />
        <script dangerouslySetInnerHTML={{ __html: COLOR_SCHEME_INIT_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_JSON_LD) }}
        />
      </head>
      <body className="min-h-screen font-sans antialiased selection:bg-accent-soft">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-pill focus:bg-ink focus:px-5 focus:py-2.5 focus:text-sm focus:font-medium focus:text-canvas"
        >
          Skip to main content
        </a>
        <LiquidProvider>
          <SmoothScrollProvider>
            <LiquidCanvas />
            <LiquidCursor />
            <LiquidTransitionOverlay />
            <Navbar />
            <main id="main-content" className="relative z-10 min-h-screen">
              {children}
            </main>
            <Footer />
          </SmoothScrollProvider>
        </LiquidProvider>
      </body>
    </html>
  );
}
