import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { MarketingNavbar } from "@/components/MarketingNavbar";
import { CourseItFooter } from "@/components/CourseItFooter";
import { ArrowLeft, ArrowRight } from "lucide-react";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Best Free YouTube Courses for AI Agents, Cybersecurity & Full-Stack | Courseyl",
  description:
    "Curated directory of top free YouTube courses turned into interactive lessons with quizzes and daily plans: LangGraph AI Agents, GenAI, Ethical Hacking, Reverse Engineering, DSA, React, and Next.js.",
  keywords: [
    "best free AI agents courses YouTube",
    "free cybersecurity ethical hacking courses",
    "free reverse engineering Ghidra courses",
    "free programming DSA courses YouTube",
    "Courseyl course library",
  ],
  alternates: {
    canonical: "https://www.courseyl.online/guides/best-free-youtube-courses-ai-coding",
  },
};

const TRACKS = [
  {
    name: "AI Agents, LangGraph & Generative AI",
    anchor: "ai-data",
    summary:
      "50+ structured courses covering LangGraph autonomous agents, MCP (Model Context Protocol), n8n AI workflows, RAG pipelines, PyTorch deep learning, and Andrej Karpathy's LLM deep dives.",
  },
  {
    name: "Cybersecurity, Ethical Hacking & Reverse Engineering",
    anchor: "cybersecurity",
    summary:
      "25+ hands-on courses spanning network penetration testing, OWASP bug bounty, Ghidra & x64dbg binary analysis, Android APK reverse engineering with JADX/Frida, and SOC fundamentals.",
  },
  {
    name: "Programming, DSA & Full-Stack Web Development",
    anchor: "programming",
    summary:
      "60+ end-to-end courses from CodeWithHarry, Apna College, Chai aur Code, Striver, JavaScript Mastery, Sheryians Coding School, and freeCodeCamp covering Python, C++, Java, Rust, Go, React, and Next.js 16.",
  },
  {
    name: "Mobile, Cloud, DevOps & Design",
    anchor: "mobile",
    summary:
      "Flutter, Jetpack Compose, SwiftUI, Docker, Kubernetes, AWS Cloud Practitioner, System Design, GFXMentor graphic design, Figma UI/UX, and Digital Marketing—all formatted into interactive daily lessons.",
  },
];

export default function BestFreeCoursesGuide() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Best Free YouTube Courses for AI Agents, Cybersecurity, Full-Stack & DSA",
    description:
      "Explore 265+ free interactive courses in the Courseyl Library organized across 17+ high-demand skill categories.",
    url: "https://www.courseyl.online/guides/best-free-youtube-courses-ai-coding",
    author: {
      "@type": "Person",
      name: "Mr. Sami (Sheikh Sami)",
      url: "https://www.courseyl.online/about",
    },
    publisher: {
      "@type": "Organization",
      name: "Courseyl",
      url: "https://www.courseyl.online",
    },
  };

  return (
    <div className="min-h-screen flex flex-col bg-paper text-ink">
      <MarketingNavbar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main className="flex-1 mx-auto w-full max-w-[780px] px-4 sm:px-6 pt-36 pb-24">
        <Link
          href="/guides"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-soft hover:text-ink transition-colors"
        >
          <ArrowLeft className="size-3.5" />
          All learning guides
        </Link>

        <h1 className="mt-4 text-3xl sm:text-5xl font-display font-medium leading-[1.1] text-ink">
          Best Free YouTube Courses for AI Agents, Cybersecurity, Full-Stack &amp; DSA
        </h1>

        <p className="mt-5 text-[1.05rem] leading-relaxed text-ink-soft">
          The <Link href="/library" className="text-moss font-medium hover:underline">Courseyl Course Library</Link> brings together 265+ top educator courses across 17+ skill tracks—already partitioned into daily lessons, placement diagnostics, study notes, and quizzes so you can start in one click with zero paywalls.
        </p>

        <div className="mt-10 space-y-6">
          {TRACKS.map((t) => (
            <section
              key={t.anchor}
              className="rounded-2xl bg-surface p-6 shadow-[0_0_0_1px_var(--line)]"
            >
              <h2 className="text-xl font-display font-medium text-ink">{t.name}</h2>
              <p className="mt-2 text-sm sm:text-base text-ink-soft leading-relaxed">
                {t.summary}
              </p>
              <Link
                href={`/library#${t.anchor}`}
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-moss hover:underline"
              >
                View courses in library <ArrowRight className="size-3.5" />
              </Link>
            </section>
          ))}
        </div>
      </main>

      <CourseItFooter />
    </div>
  );
}
