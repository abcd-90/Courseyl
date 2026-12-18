import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { MarketingNavbar } from "@/components/MarketingNavbar";
import { CourseItFooter } from "@/components/CourseItFooter";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "How to Turn Any YouTube Playlist Into an Interactive Course | Courseyl",
  description:
    "Learn how to convert YouTube videos, 20-hour tutorials, and playlists into structured day-by-day courses with placement tests, timestamped notes, and active recall quizzes.",
  keywords: [
    "turn YouTube playlist into a course",
    "YouTube to course converter",
    "AI YouTube course generator",
    "convert YouTube video to structured course",
    "YouTube study planner",
  ],
  alternates: {
    canonical: "https://www.courseyl.online/guides/turn-youtube-playlists-into-courses",
  },
};

export default function TurnYouTubePlaylistsGuide() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "How to Turn Any YouTube Playlist or 10-Hour Tutorial Into an Interactive Course",
    description:
      "Complete workflow for converting YouTube tutorials and playlists into paced interactive courses with placement tests and quizzes on Courseyl.",
    url: "https://www.courseyl.online/guides/turn-youtube-playlists-into-courses",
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
          How to Turn Any YouTube Playlist or Marathon Lecture Into an Interactive Course
        </h1>

        <p className="mt-5 text-[1.05rem] leading-relaxed text-ink-soft">
          YouTube hosts university-grade coding bootcamps, AI engineering courses, and system design deep dives completely free. The problem is not content quality—it is structure. Watching a raw 12-hour video without lesson checkpoints, quizzes, or a daily target leads most learners to abandon it by hour two.
        </p>

        <div className="mt-10 space-y-8 text-[1rem] leading-relaxed text-ink-soft">
          <section className="space-y-3">
            <h2 className="text-2xl font-display font-medium text-ink">
              1. Paste any YouTube video, playlist, or manual transcript
            </h2>
            <p>
              On <Link href="/generate" className="text-moss font-medium hover:underline">Courseyl</Link>, you can paste a single YouTube tutorial (even 15–24+ hour marathons), a multi-video playlist URL, or paste your own transcript text if captions are missing. Choose Beginner, Intermediate, or Advanced difficulty depth and decide whether your course stays private or joins the community catalog.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-display font-medium text-ink">
              2. Take the 2-minute placement test to skip what you already know
            </h2>
            <p>
              Instead of re-watching variable declarations and setup instructions for the fifth time, Courseyl builds a curriculum-grounded diagnostic test. Topics you already pass are automatically marked skipped—cutting a 6-hour or 15-hour tutorial down to only the modules you actually need.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-display font-medium text-ink">
              3. Set your daily study minutes (30m, 60m, 90m, 120m+)
            </h2>
            <p>
              Pick how many minutes per day you can realistically commit (from 5 to 480 minutes). Courseyl partitions the full video timeline proportionally into Day 1, Day 2, and Day N bins so you always have an achievable target and finish date.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-display font-medium text-ink">
              4. Lock in retention with quiz rewind and timestamped notes
            </h2>
            <ul className="space-y-2.5 pt-1">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="size-4 text-moss shrink-0 mt-1" />
                <span><strong className="text-ink">Click-to-jump study notes:</strong> Every note you write pins to the exact playback second so exam or interview revision takes one click.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="size-4 text-moss shrink-0 mt-1" />
                <span><strong className="text-ink">Quiz replay rewind:</strong> Miss a concept check after a lesson? Jump straight back to the exact second the instructor explains it inside YouTube&apos;s official player.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="size-4 text-moss shrink-0 mt-1" />
                <span><strong className="text-ink">Multi-creator Roadmaps:</strong> Chain multiple courses from different YouTubers into one tracked career roadmap.</span>
              </li>
            </ul>
          </section>
        </div>

        <div className="mt-14 rounded-3xl bg-surface p-7 shadow-[0_0_0_1px_var(--line)] flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-display font-medium text-ink">Try it free on Courseyl</h3>
            <p className="text-sm text-ink-soft">Start with 265+ pre-built courses or convert your own link.</p>
          </div>
          <div className="flex gap-3">
            <Link href="/library" className="rounded-full px-5 py-2.5 text-sm font-medium bg-paper shadow-[inset_0_0_0_1px_var(--line)] text-ink hover:bg-muted">
              Browse library
            </Link>
            <Link href="/generate" className="inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-semibold bg-primary text-primary-foreground hover:bg-moss-dark">
              Build a course <ArrowRight className="size-3.5" />
            </Link>
          </div>
        </div>
      </main>

      <CourseItFooter />
    </div>
  );
}
