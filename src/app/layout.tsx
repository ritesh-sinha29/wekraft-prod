import type { Metadata } from "next";
import { Geist_Mono, Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});
import { ClerkProvider } from "@clerk/nextjs";
import { dark } from "@clerk/ui/themes";
import { Analytics } from "@vercel/analytics/next";
import { ViewTransition } from "react";
import { Toaster } from "@/components/ui/sonner";
import { ConvexClientProvider } from "@/providers/ConvexClientProvider";
import { QueryProvider } from "@/providers/QueryProvider";
import { ThemeProvider } from "@/providers/ThemeProvider";
import { ReferralTracker } from "@/providers/ReferralTracker";
import StructuredData from "@/components/StructuredData";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "https://wekraft.tech"),
  title: {
    template: "%s | WeKraft",
    default: "WeKraft | AI-Powered Project Management & Workspace for Modern Software Teams",
  },
  description:
    "WeKraft is the ultimate AI-powered project management platform and collaborative workspace built for modern software teams. Plan sprints, track to-do lists, manage developer capacity, and coordinate complex projects with ease.",
  keywords: [
    "WeKraft",
    "AI project management",
    "AI project management platform",
    "AI project manager",
    "AI PM agent",
    "developer workspace",
    "sprint planning",
    "issue tracker",
    "agile project management",
    "team collaboration",
    "GitHub integration",
    "VS Code sync",
  ],
  authors: [{ name: "WeKraft Team" }],
  creator: "WeKraft",
  publisher: "WeKraft",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "WeKraft | AI-Powered Project Management & Workspace for Modern Software Teams",
    description: "The ultimate AI-powered project management platform and collaborative workspace built for modern software teams. Plan sprints, track to-dos, and manage developer capacity.",
    url: "https://wekraft.tech",
    siteName: "WeKraft",
    images: [
      {
        url: "/hero.png",
        width: 1200,
        height: 630,
        alt: "WeKraft - Unified Software Team Collaboration Platform",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "WeKraft | AI-Powered Project Management & Workspace for Modern Software Teams",
    description: "The ultimate AI-powered project management platform and collaborative workspace built for modern software teams. Plan sprints, track to-dos, and manage developer capacity.",
    images: ["/hero.png"],
  },
  icons: {
    icon: [
      { url: "/logo.svg", type: "image/svg+xml" },
      { url: "/logo.png", type: "image/png" },
    ],
    apple: "/logo.png",
  },
  other: {
    "geo.region": "IN",
    "geo.placename": "India",
    "geo.position": "22.309417;72.136230",
    ICBM: "22.309417, 72.136230",
  },
};

const orgSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://wekraft.tech/#organization",
  "name": "WeKraft",
  "alternateName": [
    "VKraft",
    "VCraft",
    "Wkraft",
    "We Craft",
    "We-Kraft"
  ],
  "url": "https://wekraft.tech",
  "logo": "https://wekraft.tech/logo.svg",
  "slogan": "The Unified Developer Command Center",
  "disambiguatingDescription": "A developer-focused project management and real-time collaboration SaaS platform.",
  "knowsAbout": [
    "Software Engineering",
    "Project Management",
    "Agile Software Development",
    "Git Version Control",
    "AI Productivity Tools"
  ],
  "sameAs": [
    "https://github.com/wekraft-collaboration-platform",
    "https://twitter.com/wekraft_xyz"
  ],
  "contactPoint": {
    "@type": "ContactPoint",
    "email": "support@wekraft.tech",
    "contactType": "customer support"
  }
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://wekraft.tech/#website",
  "url": "https://wekraft.tech",
  "name": "WeKraft",
  "alternateName": [
    "VKraft",
    "VCraft",
    "Wkraft",
    "We Craft",
    "We-Kraft"
  ],
  "description": "AI-Powered Project Management & Workspace for Modern Software Teams",
  "potentialAction": {
    "@type": "SearchAction",
    "target": {
      "@type": "EntryPoint",
      "urlTemplate": "https://wekraft.tech/web/docs?q={search_term_string}"
    },
    "query-input": "required name=search_term_string"
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className={`antialiased ${inter.variable} ${geistMono.variable} font-sans`}>
        <StructuredData data={[orgSchema, websiteSchema]} />
        <ClerkProvider
          appearance={{
            theme: dark,
          }}
        >
          <QueryProvider>
            <ThemeProvider
              attribute="class"
              defaultTheme="dark"
              forcedTheme="dark"
              disableTransitionOnChange
            >
              <ConvexClientProvider>
                <main>
                  <ViewTransition>
                    <ReferralTracker />
                    {children}
                  </ViewTransition>
                </main>
              </ConvexClientProvider>

              <Toaster position="top-right" />
            </ThemeProvider>
          </QueryProvider>
        </ClerkProvider>
        <Analytics />
        {process.env.NEXT_PUBLIC_GA_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}');
              `}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
