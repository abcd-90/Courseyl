import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Learning Roadmaps",
  description:
    "Structured multi-stage YouTube learning roadmaps combining sequential courses, daily study pacing, and active recall checkpoints.",
  alternates: {
    canonical: "https://www.courseyl.online/roadmaps",
  },
  openGraph: {
    title: "Learning Roadmaps | Courseyl",
    description:
      "Sequence interactive YouTube courses into complete skill roadmaps on Courseyl.",
    url: "https://www.courseyl.online/roadmaps",
  },
};

export default function RoadmapsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
