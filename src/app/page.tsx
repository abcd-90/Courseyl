import type { Metadata } from "next";
import HomeClient from "@/components/HomeClient";

export const metadata: Metadata = {
  title: {
    absolute: "Courseyl - Turn Any YouTube Video Into an Interactive Course",
  },
  description:
    "Courseyl turns any YouTube video or playlist into structured courses with active recall quizzes, interactive notes, and personalized diagnostic placement tests.",
  alternates: {
    canonical: "https://www.courseyl.online",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Courseyl",
    title: "Courseyl - The Smartest Way to Learn from YouTube",
    description:
      "Convert YouTube videos and playlists into complete courses with quizzes, study plans, and diagnostic tests.",
    url: "https://www.courseyl.online",
    images: [
      {
        url: "https://www.courseyl.online/og-image.png",
        width: 1200,
        height: 630,
        alt: "Courseyl Platform Preview",
      },
    ],
  },
};

export default function HomePage() {
  return <HomeClient />;
}
