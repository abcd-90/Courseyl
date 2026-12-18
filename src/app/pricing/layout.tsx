import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pricing & Plans",
  description:
    "Compare Courseyl plans for converting YouTube videos and playlists into structured interactive courses with quizzes, placement tests, and study notes.",
  alternates: {
    canonical: "https://www.courseyl.online/pricing",
  },
  openGraph: {
    title: "Pricing & Plans | Courseyl",
    description:
      "Start learning free on Courseyl. Join community courses or generate personalized YouTube courses.",
    url: "https://www.courseyl.online/pricing",
  },
};

export default function PricingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
