import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { hashEditToken } from "@/lib/inviteSecurity";

type RouteContext = { params: Promise<{ slug: string }> };

export async function GET(_req: Request, context: RouteContext) {
  const { slug } = await context.params;

  const invite = await prisma.invite.findUnique({
    where: { slug },
    select: {
      id: true,
      slug: true,
      templateId: true,
      content: true,
      createdAt: true,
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

  if (!invite) {
    return NextResponse.json({ error: "Invite not found." }, { status: 404 });
  }

  return NextResponse.json({ invite });
}

export async function PUT(req: Request, context: RouteContext) {
  const { slug } = await context.params;
  const editToken = req.headers.get("x-edit-token") || "";

  if (!editToken) {
    return NextResponse.json({ error: "Missing edit token." }, { status: 401 });
  }

  const existing = await prisma.invite.findUnique({ where: { slug } });
  if (!existing) {
    return NextResponse.json({ error: "Invite not found." }, { status: 404 });
  }

  if (existing.editKeyHash !== hashEditToken(editToken)) {
    return NextResponse.json({ error: "Invalid edit token." }, { status: 403 });
  }

  const body = await req.json();
  const updated = await prisma.invite.update({
    where: { slug },
    data: {
      templateId: body.templateId ?? existing.templateId,
      content: body.content ?? existing.content,
    },
    select: {
      id: true,
      slug: true,
      templateId: true,
      content: true,
      updatedAt: true,
    },
  });

  return NextResponse.json({ invite: updated });
}