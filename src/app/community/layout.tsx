import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Community Courses & Learning Roadmaps",
  description:
    "Explore 260+ free interactive courses and curated learning roadmaps built from YouTube tutorials on AI, Programming, Web Development, Cybersecurity, and more.",
  alternates: {
    canonical: "https://www.courseyl.online/community",
  },
  openGraph: {
    title: "Community Courses & Learning Roadmaps | Courseyl",
    description:
      "Browse free interactive YouTube courses and multi-stage roadmaps created by learners on Courseyl.",
    url: "https://www.courseyl.online/community",
  },
};

export default function CommunityLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
