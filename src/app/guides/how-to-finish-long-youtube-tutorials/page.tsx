import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { MarketingNavbar } from "@/components/MarketingNavbar";
import { CourseItFooter } from "@/components/CourseItFooter";
import { ArrowLeft, ArrowRight } from "lucide-react";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Why 90% of Learners Quit Long YouTube Tutorials (And How Pacing Fixes It) | Courseyl",
  description:
    "Discover the science behind daily study pacing, active recall quizzes, and skipping known material to actually finish 10+ hour YouTube coding and AI courses.",
  keywords: [
    "finish long YouTube tutorials",
    "YouTube daily study plan",
    "active recall video notes",
    "YouTube learning distraction free",
  ],
  alternates: {
    canonical: "https://www.courseyl.online/guides/how-to-finish-long-youtube-tutorials",
  },
};

export default function FinishLongTutorialsGuide() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Why 90% of Learners Quit 12-Hour YouTube Tutorials (And How Daily Pacing Fixes It)",
    description:
      "Actionable study framework using daily time budgets, diagnostic lesson skipping, and timestamped active recall to finish long YouTube tutorials.",
    url: "https://www.courseyl.online/guides/how-to-finish-long-youtube-tutorials",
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
          Why 90% of Learners Quit 12-Hour YouTube Tutorials (And How Daily Pacing Fixes It)
        </h1>

        <p className="mt-5 text-[1.05rem] leading-relaxed text-ink-soft">
          Bookmarking a 12-hour C++, Python, or Ethical Hacking video feels productive—until three weeks pass and the video sits untouched in your Watch Later queue. Open-ended goals fail because YouTube optimizes for algorithmic clicks, not completion.
        </p>

        <div className="mt-10 space-y-8 text-[1rem] leading-relaxed text-ink-soft">
          <section className="space-y-3">
            <h2 className="text-2xl font-display font-medium text-ink">
              Replace marathon willpower with fixed daily bins
            </h2>
            <p>
              When a 12-hour course is split into six 2-hour or twelve 60-minute daily bins on <Link href="/planner" className="text-moss font-medium hover:underline">Courseyl&apos;s Daily Planner</Link>, every study session has a clear start and finish line. Completing Day 1 gives measurable momentum instead of staring at a 10-hour progress bar.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-display font-medium text-ink">
              Eliminate boredom by testing out of familiar basics
            </h2>
            <p>
              Watching basics you already know drains motivation before you ever reach intermediate architecture. Running a 2-minute placement diagnostic lets you skip mastered introductory lessons automatically and start where real learning begins.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-display font-medium text-ink">
              Verify understanding immediately, not after forgetting
            </h2>
            <p>
              After each bite-sized lesson, active recall quizzes reveal blind spots right away. When you miss a question, timestamped rewind sends you straight to the exact minute of the lecture so misconceptions are corrected on the spot.
            </p>
          </section>
        </div>

        <div className="mt-14 rounded-3xl bg-surface p-7 shadow-[0_0_0_1px_var(--line)] flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-display font-medium text-ink">Build your study streak today</h3>
            <p className="text-sm text-ink-soft">Pick a course from 17+ categories and study at your daily pace.</p>
          </div>
          <Link href="/library" className="inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-semibold bg-primary text-primary-foreground hover:bg-moss-dark">
            Explore 265+ Courses <ArrowRight className="size-3.5" />
          </Link>
        </div>
      </main>

      <CourseItFooter />
    </div>
  );
}
