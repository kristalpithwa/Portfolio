import React from "react";
import type { Metadata, Viewport } from "next";
import { DM_Sans, Geist_Mono, Space_Grotesk } from "next/font/google";
import ClientCanvas from "@/components/ui/ClientCanvas";
import { ToastProvider } from "@/components/ui/Toast";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { personalInfo, seoConfig } from "@/data/portfolioData";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(personalInfo.websiteUrl),
  title: {
    default: seoConfig.title,
    template: seoConfig.titleTemplate,
  },
  description: seoConfig.description,
  keywords: seoConfig.keywords,
  authors: [{ name: personalInfo.name }],
  creator: personalInfo.name,
  publisher: personalInfo.name,
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  alternates: {
    canonical: personalInfo.websiteUrl,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: personalInfo.websiteUrl,
    siteName: personalInfo.name,
    title: `${personalInfo.name} | ${personalInfo.role}`,
    description: seoConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${personalInfo.name} | ${personalInfo.shortRole}`,
    description: seoConfig.description,
    creator: seoConfig.twitterHandle,
  },
  icons: {
    icon: "/images/emoji.svg",
    shortcut: "/images/emoji.svg",
    apple: "/images/emoji.svg",
  },
  manifest: "/manifest.json",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: personalInfo.name,
    alternateName: `${personalInfo.name} Portfolio`,
    url: personalInfo.websiteUrl,
  };

  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: personalInfo.name,
    jobTitle: personalInfo.jobTitle,
    description: personalInfo.about.bio,
    url: personalInfo.websiteUrl,
    image: personalInfo.avatar,
    sameAs: [
      `https://github.com/${personalInfo.name.toLowerCase().replace(/\s+/g, "")}`,
      "https://www.linkedin.com/in/kristal-pithwa",
    ],
    knowsAbout: [
      "Full-Stack Development",
      "Next.js",
      "React",
      "TypeScript",
      "Python",
      "FastAPI",
      "Supabase",
      "PostgreSQL",
      "AI / LLM Integration",
      "React Native",
      "iOS Development",
      "Android Development",
      "SaaS Architecture",
    ],
    workLocation: {
      "@type": "Place",
      name: personalInfo.location,
    },
  };

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: `${personalInfo.name} - ${personalInfo.jobTitle}`,
    url: personalInfo.websiteUrl,
    logo: `${personalInfo.websiteUrl}/images/emoji.svg`,
    description: seoConfig.description,
    sameAs: [
      `https://github.com/${personalInfo.name.toLowerCase().replace(/\s+/g, "")}`,
      "https://www.linkedin.com/in/kristal-pithwa",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "Customer Service",
      email: personalInfo.email,
      availableLanguage: ["en"],
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: personalInfo.websiteUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Work",
        item: `${personalInfo.websiteUrl}#work`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "About",
        item: `${personalInfo.websiteUrl}#about`,
      },
      {
        "@type": "ListItem",
        position: 4,
        name: "Contact",
        item: `${personalInfo.websiteUrl}#contact`,
      },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: seoConfig.faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${dmSans.variable} ${geistMono.variable} scroll-smooth`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body className="min-h-screen bg-[#0F172A] text-[#F8FAFC] font-sans overflow-x-hidden selection:bg-cyan-500/20 selection:text-white antialiased">
        <ToastProvider>
          <ClientCanvas />
          <div className="noise-overlay" />
          {children}
          <Analytics />
          <SpeedInsights />
        </ToastProvider>
      </body>
    </html>
  );
}
