import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

type RouteContext = { params: Promise<{ slug: string }> };

export async function POST(req: Request, context: RouteContext) {
  const { slug } = await context.params;
  const body = await req.json();

  const name = String(body.name || "").trim().slice(0, 80);
  const relation = String(body.relation || "").trim().slice(0, 60);
  const message = String(body.message || "").trim().slice(0, 400);

  if (!name || !message) {
    return NextResponse.json(
      { error: "Name and blessing message are required." },
      { status: 400 }
    );
  }

  const invite = await prisma.invite.findUnique({
    where: { slug },
    select: { id: true },
  });

  if (!invite) {
    return NextResponse.json({ error: "Invite not found." }, { status: 404 });
  }

  const wish = await prisma.wish.create({
    data: {
      inviteId: invite.id,
      name,
      relation: relation || null,
      message,
    },
    select: {
      id: true,
      name: true,
      relation: true,
      message: true,
      createdAt: true,
    },
  });

  return NextResponse.json({ wish }, { status: 201 });
}