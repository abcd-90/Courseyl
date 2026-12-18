import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { MarketingNavbar } from "@/components/MarketingNavbar";
import { CourseItFooter } from "@/components/CourseItFooter";
import { ArrowRight, BookOpen } from "lucide-react";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Learning Guides — Finish YouTube Courses Faster | Courseyl",
  description:
    "Practical guides on turning YouTube videos and playlists into structured courses, using active recall quizzes, diagnostic placement tests, and daily study pacing.",
  keywords: [
    "turn YouTube playlist into course",
    "AI study planner YouTube",
    "best free YouTube courses",
    "active recall video learning",
    "Courseyl guides",
  ],
  alternates: {
    canonical: "https://www.courseyl.online/guides",
  },
  openGraph: {
    title: "Learning Guides | Courseyl",
    description:
      "Practical playbooks for finishing long YouTube tutorials with daily pacing, placement tests, and active recall.",
    url: "https://www.courseyl.online/guides",
  },
};

const GUIDES = [
  {
    slug: "turn-youtube-playlists-into-courses",
    badge: "Workflow Guide · 4 min read",
    title: "How to Turn Any YouTube Playlist or 10-Hour Tutorial Into an Interactive Course",
    description:
      "Step-by-step workflow to split marathon coding lectures and YouTube playlists into daily lessons, diagnostic placement tests, timestamped notes, and active recall quizzes.",
  },
  {
    slug: "how-to-finish-long-youtube-tutorials",
    badge: "Study Science · 5 min read",
    title: "Why 90% of Learners Quit 12-Hour YouTube Tutorials (And How Daily Pacing Fixes It)",
    description:
      "Learn how 30–120 minute daily study bins, skipping mastered chapters via placement diagnostics, and timestamp-anchored recall quizzes turn passive watching into real skill mastery.",
  },
  {
    slug: "best-free-youtube-courses-ai-coding",
    badge: "2026 Curated Picks · 6 min read",
    title: "Best Free YouTube Courses for AI Agents, Cybersecurity, Full-Stack & DSA",
    description:
      "Explore top educator courses on Courseyl across LangGraph, Generative AI, Ethical Hacking, Reverse Engineering, Next.js, C++, Java, Flutter, and System Design.",
  },
];

export default function GuidesIndexPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Courseyl Learning Guides",
    url: "https://www.courseyl.online/guides",
    description:
      "Educational playbooks for structured YouTube learning, active recall, daily pacing, and free skill roadmaps.",
  };

  return (
    <div className="min-h-screen flex flex-col bg-paper text-ink transition-colors duration-300">
      <MarketingNavbar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main className="flex-1 mx-auto w-full max-w-[880px] px-4 sm:px-6 pt-36 pb-24">
        <span className="inline-flex items-center gap-2 rounded-full bg-lime-soft px-3.5 py-[7px] text-[0.78rem] font-medium text-pill-ink">
          <BookOpen className="size-3.5" />
          Learning guides
        </span>

        <h1 className="mt-4 text-h1 font-medium leading-[1.08] text-ink">
          Playbooks for{" "}
          <em className="italic text-moss font-serif">actually finishing</em> YouTube courses.
        </h1>

        <p className="mt-5 text-[1.05rem] leading-relaxed text-ink-soft max-w-2xl">
          Practical guides on converting long YouTube lectures and playlists into paced daily schedules, testing out of topics you already know, and retaining concepts with active recall.
        </p>

        <div className="mt-12 divide-y divide-[var(--line)] border-y border-[var(--line)]">
          {GUIDES.map((g) => (
            <article key={g.slug} className="py-8 group">
              <span className="font-mono text-[0.72rem] uppercase tracking-[0.08em] text-moss font-semibold">
                {g.badge}
              </span>
              <h2 className="mt-2 text-h3 font-medium text-ink group-hover:text-moss transition-colors">
                <Link href={`/guides/${g.slug}`}>{g.title}</Link>
              </h2>
              <p className="mt-2 text-[0.96rem] leading-relaxed text-ink-soft">
                {g.description}
              </p>
              <Link
                href={`/guides/${g.slug}`}
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-moss hover:underline"
              >
                Read guide
                <ArrowRight className="size-3.5" />
              </Link>
            </article>
          ))}
        </div>

        <div className="mt-14 rounded-3xl bg-surface p-8 shadow-[0_0_0_1px_var(--line)] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-display font-medium text-ink">
              Ready to try a structured course right now?
            </h3>
            <p className="mt-1 text-sm text-ink-soft">
              Browse 265+ free ready-to-study courses across AI, Programming, Cybersecurity, Web Dev, and Design.
            </p>
          </div>
          <Link
            href="/library"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-primary text-primary-foreground hover:bg-moss-dark px-6 py-3 text-sm font-semibold transition-all"
          >
            Browse Course Library
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </main>

      <CourseItFooter />
    </div>
  );
}
