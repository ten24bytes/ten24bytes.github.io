import { FlickeringGrid } from "@/components/magicui/flickering-grid";
import Navbar from "@/components/navbar";
import { ThemeProvider } from "@/components/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { COMPANIES, EDUCATION, LOCATION, SITE, SKILLS } from "@/data/resume";
import { cn } from "@/lib/utils";
import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });

const previewImage = { url: "/og.png", width: 1200, height: 630, alt: SITE.name };

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.shortName} | Software Engineer`, template: `%s | ${SITE.shortName}` },
  description: SITE.description,
  alternates: { canonical: "/" },
  openGraph: {
    title: SITE.shortName,
    description: SITE.description,
    url: SITE.url,
    siteName: SITE.name,
    locale: "en_US",
    type: "profile",
    images: [previewImage],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.shortName,
    description: SITE.description,
    images: [previewImage],
  },
};

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE.name,
  url: SITE.url,
  image: `${SITE.url}${SITE.avatar}`,
  description: SITE.description,
  jobTitle: COMPANIES[0].roles[0].title,
  worksFor: { "@type": "Organization", name: COMPANIES[0].name },
  address: {
    "@type": "PostalAddress",
    addressLocality: LOCATION.city,
    addressCountry: LOCATION.countryCode,
  },
  alumniOf: EDUCATION.map(({ school }) => ({ "@type": "CollegeOrUniversity", name: school })),
  knowsAbout: SKILLS.flatMap((group) => group.keywords),
  sameAs: [SITE.linkedin, SITE.github],
};

// Without JavaScript: skip the entrance animation and show all work details.
const noScriptCss = `
.blur-fade { opacity: 1 !important; filter: none !important; transform: none !important; }
.accordion-content { visibility: visible !important; grid-template-rows: 1fr !important; }
nav { display: none; }`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <noscript>
          <style dangerouslySetInnerHTML={{ __html: noScriptCss }} />
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }}
        />
      </head>
      <body
        className={cn("min-h-screen bg-background font-sans antialiased relative", geist.variable)}
      >
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <TooltipProvider delayDuration={0}>
            <div className="absolute inset-x-0 top-0 h-[100px] overflow-hidden z-0">
              <FlickeringGrid
                className="h-full w-full"
                squareSize={2}
                gridGap={2}
                style={{
                  maskImage: "linear-gradient(to bottom, black, transparent)",
                  WebkitMaskImage: "linear-gradient(to bottom, black, transparent)",
                }}
              />
            </div>
            <div className="relative z-10 max-w-2xl mx-auto py-12 pb-28 sm:py-24 sm:pb-32 px-6">
              {children}
            </div>
            <Navbar />
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
