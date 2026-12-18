import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Lesson Player",
  robots: {
    index: false,
    follow: false,
  },
};

export default function LearnLessonLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
