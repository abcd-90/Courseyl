import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Create Learning Roadmap",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NewRoadmapLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
