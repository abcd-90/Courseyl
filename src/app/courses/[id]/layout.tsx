import type { Metadata } from "next";
import { prisma } from "@/lib/db";
import { getCleanThumbnailUrl } from "@/lib/thumbnail";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;

  try {
    const course = await prisma.course.findFirst({
      where: {
        OR: [{ id }, { slug: id }],
      },
      select: {
        id: true,
        slug: true,
        title: true,
        description: true,
        thumbnailUrl: true,
        isPublic: true,
        status: true,
        source: {
          select: {
            youtubeId: true,
            channelTitle: true,
          },
        },
      },
    });

    if (!course) {
      return {
        title: "Course Not Found",
        robots: { index: false, follow: false },
      };
    }

    const canonicalSlug = course.slug || course.id;
    const canonicalUrl = `https://www.courseyl.online/courses/${canonicalSlug}`;
    const thumb = getCleanThumbnailUrl(
      course.thumbnailUrl,
      course.slug,
      course.source?.youtubeId
    );
    const desc =
      course.description?.trim().slice(0, 160) ||
      `Learn "${course.title}" with structured lessons, active recall quizzes, study notes, and a daily study plan on Courseyl.`;
    const shouldIndex = Boolean(course.isPublic && course.status === "READY");

    return {
      title: course.title,
      description: desc,
      alternates: {
        canonical: canonicalUrl,
      },
      robots: shouldIndex
        ? { index: true, follow: true }
        : { index: false, follow: false },
      openGraph: {
        title: `${course.title} | Courseyl`,
        description: desc,
        url: canonicalUrl,
        type: "article",
        images: thumb ? [{ url: thumb, alt: course.title }] : undefined,
      },
      twitter: {
        card: "summary_large_image",
        title: `${course.title} | Courseyl`,
        description: desc,
        images: thumb ? [thumb] : undefined,
      },
    };
  } catch {
    return {
      title: "Interactive Course",
      alternates: {
        canonical: `https://www.courseyl.online/courses/${id}`,
      },
    };
  }
}

export default function CourseDetailLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
