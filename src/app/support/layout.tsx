import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Support & Help",
  description:
    "Get help with Courseyl accounts, YouTube course generation, study notes, quizzes, or billing.",
  alternates: {
    canonical: "https://www.courseyl.online/support",
  },
};

export default function SupportLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
