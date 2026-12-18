import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "My Courses",
  description: "Your enrolled and personal Courseyl courses.",
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

export default function MyCoursesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
