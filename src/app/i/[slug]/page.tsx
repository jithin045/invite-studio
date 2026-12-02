import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlessingsWall from "@/components/common/BlessingsWall";
import InviteRenderer from "@/components/templates/InviteRenderer";
import { prisma } from "@/lib/prisma";
import { resolveInviteData } from "@/lib/resolveInviteData";
import { DeepPartial, InviteContent, TemplateId } from "@/types/invite";

type PageProps = {
  params: Promise<{ slug: string }>;
};

async function getInviteBySlug(slug: string) {
  return prisma.invite.findUnique({
    where: { slug },
    select: {
      slug: true,
      templateId: true,
      content: true,
      wishes: {
        where: { isVisible: true },
        orderBy: { createdAt: "desc" },
        select: {
          id: true,
          name: true,
          relation: true,
          message: true,
          createdAt: true,
        },
      },
    },
  });
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const record = await getInviteBySlug(slug);

  if (!record) {
    return { title: "Invitation Not Found — Invite Studio" };
  }

  const data = resolveInviteData(record.content as DeepPartial<InviteContent>);
  const title = `${data.couple.groomName.en} weds ${data.couple.brideName.en}`;
  const description = `${data.hero.dateDisplay.en} • ${data.hero.muhurtham.en}`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: [{ url: data.hero.coverImage, width: 1200, height: 630 }],
      type: "website",
    },
  };
}

async function PublicInviteContent({ params }: PageProps) {
  const { slug } = await params;
  const record = await getInviteBySlug(slug);

  if (!record) {
    notFound();
  }

  const resolvedData = resolveInviteData(
    record.content as DeepPartial<InviteContent>
  );

  const initialWishes = record.wishes.map((w) => ({
    ...w,
    createdAt: w.createdAt.toISOString(),
  }));

  return (
    <main className="min-h-screen bg-[#1A1613] flex justify-center">
      <div className="w-full max-w-[440px] min-h-screen bg-[#FAF7F0] shadow-2xl">
        <InviteRenderer
          templateId={record.templateId as TemplateId}
          data={resolvedData}
        />
        <BlessingsWall slug={record.slug} initialWishes={initialWishes} />
      </div>
    </main>
  );
}

export default function PublicInvitePage({ params }: PageProps) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#1A1613]" />}>
      <PublicInviteContent params={params} />
    </Suspense>
  );
}