import type { Metadata } from "next";
import "./globals.css";
import { SiteSettingsProvider } from "@/components/SiteSettingsProvider";
import { GlobalPlatformShell } from "@/components/GlobalPlatformShell";
import { getPublicSettings } from "@/lib/settings";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const publicSettings = await getPublicSettings().catch(() => null);
  const baseUrl = "https://www.courseyl.online";
  const defaultTitle = "Courseyl - Turn Any YouTube Video Into an Interactive Course";
  const description =
    "Courseyl turns any YouTube video or playlist into structured courses with active recall quizzes, interactive notes, and personalized diagnostic placement tests.";

  const googleVerification =
    publicSettings?.structure?.googleSearchConsoleToken?.trim() ||
    process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ||
    "yQE25xFJSaYPDeBvbvdTlsRkYyIMASgBcJnhjjGt4IA";

  return {
    metadataBase: new URL(baseUrl),
    title: {
      default: defaultTitle,
      template: "%s | Courseyl",
    },
    description,
    keywords: [
      "Courseyl",
      "courseyl.online",
      "www.courseyl.online",
      "Courseyl AI",
      "YouTube to course converter",
      "interactive YouTube learning",
      "video to interactive course",
      "diagnostic placement test",
      "study YouTube videos faster",
      "AI curriculum generator",
      "distraction free learning",
    ],
    authors: [
      { name: "Mr. Sami (Sheikh Sami)", url: "https://www.courseyl.online/about" },
      { name: "Courseyl", url: baseUrl },
    ],
    creator: "Mr. Sami (Sheikh Sami)",
    publisher: "Courseyl",
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: "Courseyl",
      title: "Courseyl - The Smartest Way to Learn from YouTube",
      description:
        "Convert YouTube videos and playlists into complete courses with quizzes, study plans, and diagnostic tests.",
      url: baseUrl,
      images: [
        {
          url: "https://www.courseyl.online/og-image.png",
          width: 1200,
          height: 630,
          alt: "Courseyl Platform Preview",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "Courseyl - The Smartest Way to Learn from YouTube",
      description:
        "Convert YouTube videos and playlists into complete courses with quizzes, study plans, and diagnostic tests.",
      images: ["https://www.courseyl.online/og-image.png"],
    },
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
    icons: {
      icon: [
        { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
        { url: "/icon-96.png", type: "image/png", sizes: "96x96" },
        { url: "/icon-48.png", type: "image/png", sizes: "48x48" },
        { url: "/icon.svg", type: "image/svg+xml" },
        { url: "/favicon.ico", sizes: "any" },
      ],
      shortcut: "/favicon.ico",
      apple: [
        { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
      ],
    },
    verification: {
      google: googleVerification,
    },
  };
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const publicSettings = await getPublicSettings();
  const gaId = publicSettings?.structure?.googleAnalyticsId?.trim();
  const customHeadScripts = publicSettings?.structure?.customHeadScripts?.trim();

  const jsonLdGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": "https://www.courseyl.online/#website",
        "url": "https://www.courseyl.online",
        "name": "Courseyl",
        "alternateName": ["Courseyl Online", "Courseyl App"],
        "description":
          "Courseyl turns any YouTube video or playlist into structured courses with active recall quizzes, interactive notes, and personalized diagnostic placement tests.",
        "potentialAction": {
          "@type": "SearchAction",
          "target": "https://www.courseyl.online/library?q={search_term_string}",
          "query-input": "required name=search_term_string",
        },
        "sameAs": [
          "https://www.linkedin.com/company/courseyl/",
          "https://twitter.com/courseyl",
          "https://www.instagram.com/courseyl/",
          "https://www.courseyl.online/llms.txt",
        ],
      },
      {
        "@type": "Person",
        "@id": "https://www.courseyl.online/#founder",
        "name": "Mr. Sami",
        "alternateName": ["Sheikh Sami", "Mr Sami", "Sami (Courseyl Founder)"],
        "jobTitle": "Founder & Lead Full-Stack Software Engineer",
        "nationality": "Pakistani",
        "homeLocation": {
          "@type": "Place",
          "name": "Multan, Punjab, Pakistan",
        },
        "email": "sheikhsami3082@gmail.com",
        "url": "https://www.courseyl.online/about",
        "description":
          "Mr. Sami (Sheikh Sami) is the founder and lead full-stack software engineer of Courseyl. A 20-year-old software engineering university student from Multan, Pakistan, dedicated to developing intelligent web apps, SaaS tools, and distraction-free AI learning platforms.",
        "knowsAbout": [
          "Full-Stack Web Development",
          "Artificial Intelligence Applications",
          "Next.js & React Ecosystem",
          "Software Architecture",
          "Educational Technology",
          "PostgreSQL & Database Design",
        ],
      },
      {
        "@type": "Organization",
        "@id": "https://www.courseyl.online/#organization",
        "name": "Courseyl",
        "url": "https://www.courseyl.online",
        "logo": "https://www.courseyl.online/logo.png",
        "email": "thecourseyl@gmail.com",
        "founder": {
          "@id": "https://www.courseyl.online/#founder",
        },
      },
      {
        "@type": "SoftwareApplication",
        "@id": "https://www.courseyl.online/#application",
        "name": "Courseyl",
        "operatingSystem": "All",
        "applicationCategory": "EducationalApplication",
        "applicationSubCategory": "Educational Platform & Course Builder",
        "url": "https://www.courseyl.online",
        "description":
          "Turn any YouTube video, 20-hour marathon tutorial, playlist, or transcript into a structured interactive course with a 2-minute lesson-skipping placement test, daily study planner, timestamped click-to-jump notes, quiz rewind, multi-creator roadmaps, and 265+ free public courses.",
        "author": {
          "@id": "https://www.courseyl.online/#founder",
        },
        "creator": {
          "@id": "https://www.courseyl.online/#founder",
        },
        "offers": {
          "@type": "Offer",
          "price": "0",
          "priceCurrency": "USD",
        },
        "featureList": [
          "YouTube Video, Playlist, and Manual Transcript to Course Conversion",
          "2-Minute Diagnostic Placement Test with Automatic Lesson Skipping",
          "Customizable Daily Study Planner (30m, 60m, 90m, 120m, or 5-480m Custom Pace)",
          "Exact-Second Timestamped Notes with 1-Click Video Jump",
          "Active Recall Quizzes with Instant Timestamp Video Rewind",
          "Multi-Creator Multi-Stage Learning Roadmaps",
          "15h-24h+ Marathon Video Full Duration Distribution",
          "Beginner, Intermediate, and Advanced Difficulty Targeting",
          "Public and Private Course Visibility Toggles",
          "265+ Pre-Built Free Public Courses Across 17+ Skill Categories",
          "Distraction-Free Light & Dark Mode Video Player Room",
          "100% Creator Views Preserved via Official YouTube Player",
        ],
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.courseyl.online/#faq",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "Who founded and created Courseyl?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text":
                "Courseyl was founded and developed by Mr. Sami (Sheikh Sami), a 20-year-old Full-Stack Web Developer and Software Engineering university student based in Multan, Pakistan.",
            },
          },
          {
            "@type": "Question",
            "name": "What is Courseyl?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text":
                "Courseyl is a platform that transforms YouTube videos and playlists into structured, distraction-free courses with quizzes, diagnostic placement tests, and progress tracking.",
            },
          },
          {
            "@type": "Question",
            "name": "Is Courseyl free to use?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text":
                "Yes, Courseyl provides full free access to build and join interactive courses generated from YouTube.",
            },
          },
          {
            "@type": "Question",
            "name": "Does Courseyl include a daily study planner, timestamped notes, and learning roadmaps?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text":
                "Yes. Courseyl splits any video or playlist into day-by-day schedules tailored to your daily minutes (30, 60, 90, 120, or custom 5-480 minutes), lets you save exact-second timestamped notes that jump straight back to that video moment, and supports multi-creator multi-stage Learning Roadmaps.",
            },
          },
          {
            "@type": "Question",
            "name": "How many free courses are available on Courseyl?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text":
                "Courseyl's public library hosts 265+ free interactive courses across 17+ topics—including AI Agents, Generative AI, Cybersecurity & Reverse Engineering, Programming & DSA, Web & Mobile Development, Cloud & DevOps, Design, and Business—all free to join with no credit card required.",
            },
          },
          {
            "@type": "Question",
            "name": "How does Courseyl handle videos without captions or 10+ hour playlists?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text":
                "Courseyl handles full 15h-24h+ marathon videos and playlists across their complete timeline without 1-hour cutoffs, and provides a manual transcript input fallback if a video lacks captions, plus Beginner, Intermediate, and Advanced difficulty targeting and public/private visibility toggles.",
            },
          },
          {
            "@type": "Question",
            "name": "How does the Courseyl placement test work?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text":
                "Courseyl analyzes the curriculum to generate a 2-minute adaptive diagnostic test that automatically marks mastered lessons as skipped so you only study what you do not yet know.",
            },
          },
        ],
      },
    ],
  };

  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <head>
        <link rel="icon" type="image/png" sizes="192x192" href="/icon-192.png" />
        <link rel="icon" type="image/png" sizes="96x96" href="/icon-96.png" />
        <link rel="icon" type="image/png" sizes="48x48" href="/icon-48.png" />
        <link rel="icon" type="image/svg+xml" href="/icon.svg" />
        <link rel="shortcut icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLdGraph),
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function() {
              try {
                var theme = localStorage.getItem('theme');
                if (theme === 'dark') {
                  document.documentElement.classList.add('dark');
                  document.documentElement.classList.remove('light');
                  document.documentElement.style.colorScheme = 'dark';
                } else {
                  document.documentElement.classList.remove('dark');
                  document.documentElement.classList.add('light');
                  document.documentElement.style.colorScheme = 'light';
                }
              } catch (e) {}
            })();`,
          }}
        />
        {gaId && (
          <>
            <script
              async
              src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`}
            />
            <script
              id="google-analytics-inline"
              dangerouslySetInnerHTML={{
                __html: `window.dataLayer = window.dataLayer || [];function gtag(){dataLayer.push(arguments);}gtag('js', new Date());gtag('config', '${gaId.replace(/'/g, "\\'")}');`,
              }}
            />
          </>
        )}
        {customHeadScripts && (
          <div
            id="custom-head-injection"
            style={{ display: "none" }}
            dangerouslySetInnerHTML={{ __html: customHeadScripts }}
          />
        )}
      </head>
      <body className="min-h-full flex flex-col selection:bg-[#4b5e1e] selection:text-[#f6f8ec]">
        <SiteSettingsProvider initialSettings={publicSettings as any}>
          <GlobalPlatformShell>{children}</GlobalPlatformShell>
        </SiteSettingsProvider>
      </body>
    </html>
  );
}
