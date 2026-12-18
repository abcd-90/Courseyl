import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Placement Test",
  robots: {
    index: false,
    follow: false,
  },
};

export default function PlacementTestLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
